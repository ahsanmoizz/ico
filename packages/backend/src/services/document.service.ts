import { db } from '../db/connection.js';
import { documents, agents } from '../db/schema/index.js';
import { AppError } from '../utils/api-error.js';
import { getLogger } from '../utils/logger.js';
import { eq } from 'drizzle-orm';

const log = getLogger('document-service');

export type DocumentType = 'id_proof' | 'address_proof' | 'certification' | 'board_resolution';

export interface UploadDocumentDto {
  agentId: string;
  documentType: DocumentType;
  fileUrl: string;
  expiryDate?: Date;
}

export class DocumentService {
  /**
   * Internal wrapper to insert a document record inside or outside a transaction.
   */
  async appendDocument(data: UploadDocumentDto, txOpt?: any) {
    const tx = txOpt || db;
    
    // We do NOT delete the old one, we keep it for audit.
    // Instead, we just insert the new one as 'pending'.
    const [doc] = await tx
      .insert(documents)
      .values({
        agentId: data.agentId,
        documentType: data.documentType,
        documentUrl: data.fileUrl,
        expiryDate: data.expiryDate,
        status: 'pending',
      } as any)
      .returning();

    log.info('Document uploaded', { agentId: data.agentId, docId: doc.id, type: data.documentType });
    return doc;
  }

  /**
   * Finalize Stage 2 Registration
   * - Saves all documents
   * - Updates Agent Location & Status
   */
  async finalizeStage2(
    agentId: string, 
    userId: string,
    payload: {
      latitude: string;
      longitude: string;
      officeAddress: string;
    },
    files: {
      idProof: { url: string; expiry?: Date };
      addressProof: { url: string; expiry?: Date };
      certification: { url: string; expiry?: Date };
      boardResolution?: { url: string; expiry?: Date }; // For companies only
    }
  ) {
    return await db.transaction(async (tx) => {
      // 1. Validate Agent
      const agent = await tx.query.agents.findFirst({
        where: eq(agents.id, agentId),
      });

      if (!agent) throw AppError.notFound('Agent not found');
      if (agent.userId !== userId) throw AppError.forbidden('Agent does not belong to token user');
      if (agent.status !== 'pre_approved') {
        throw AppError.badRequest(`Agent cannot submit Stage 2 from status: ${agent.status}`);
      }

      // 2. Insert Documents
      await this.appendDocument({ agentId, documentType: 'id_proof', fileUrl: files.idProof.url, expiryDate: files.idProof.expiry }, tx);
      await this.appendDocument({ agentId, documentType: 'address_proof', fileUrl: files.addressProof.url, expiryDate: files.addressProof.expiry }, tx);
      await this.appendDocument({ agentId, documentType: 'certification', fileUrl: files.certification.url, expiryDate: files.certification.expiry }, tx);
      
      if (agent.agentType === 'company') {
        if (!files.boardResolution) throw AppError.badRequest('Board Resolution is required for companies');
        await this.appendDocument({ agentId, documentType: 'board_resolution', fileUrl: files.boardResolution.url, expiryDate: files.boardResolution.expiry }, tx);
      }

      // 3. Update Agent
      const [updatedAgent] = await tx
        .update(agents)
        .set({
          latitude: payload.latitude,
          longitude: payload.longitude,
          officeAddress: payload.officeAddress,
          status: 'pending_final_approval',
        } as any)
        .where(eq(agents.id, agentId))
        .returning();

      log.info('Agent finalized Stage 2', { agentId });
      return updatedAgent;
    });
  }
}

export const documentService = new DocumentService();
