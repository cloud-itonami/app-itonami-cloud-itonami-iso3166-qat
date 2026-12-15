import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitMarketEntryApplication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicantCrNumber: {
      displayName: 'ApplicantCrNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentPhase: {
      displayName: 'CurrentPhase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceChecklistComplete: {
      displayName: 'EvidenceChecklistComplete';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    llmAdvisorConfidence: {
      displayName: 'LlmAdvisorConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    submissionDate: {
      displayName: 'SubmissionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Creates a new market-entry application and transitions it to the 'intake' phase.
   */
  export interface Params {
    readonly applicantCrNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentPhase: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceChecklistComplete?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly llmAdvisorConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly submissionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new market-entry application and transitions it to the 'intake' phase.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitMarketEntryApplication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitMarketEntryApplication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new market-entry application and transitions it to the 'intake' phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicantCrNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentPhase
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [evidenceChecklistComplete]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} [llmAdvisorConfidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} submissionDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitMarketEntryApplication extends ActionDefinition<submitMarketEntryApplication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitMarketEntryApplication';
    description: "Creates a new market-entry application and transitions it to the 'intake' phase.";
    displayName: 'Submit Market-Entry Application';
    modifiedEntities: {
      MarketEntryApplication: {
        created: true;
        modified: false;
      };
    };
    parameters: submitMarketEntryApplication.ParamsDefinition;
    rid: 'ri.action.submit-market-entry-application';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-market-entry-application';

    signatures: submitMarketEntryApplication.Signatures;
  };
  apiName: 'submitMarketEntryApplication';
  type: 'action';
  unsanitizedApiName: 'submit-market-entry-application';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitMarketEntryApplication: submitMarketEntryApplication = {
  apiName: 'submitMarketEntryApplication',
  type: 'action',
  unsanitizedApiName: 'submit-market-entry-application',
  osdkMetadata: $osdkMetadata,
};
