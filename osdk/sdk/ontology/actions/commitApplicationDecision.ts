import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitApplicationDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionTaken: {
      displayName: 'ActionTaken';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applicationId: {
      displayName: 'ApplicationId';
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
    decidedBy: {
      displayName: 'DecidedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    decisionTimestamp: {
      displayName: 'DecisionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Appends an immutable 'commit' entry to the audit ledger when all governor checks pass.
   */
  export interface Params {
    readonly actionTaken: ActionParam.PrimitiveType<'string'>;

    readonly applicationId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decidedBy: ActionParam.PrimitiveType<'string'>;

    readonly decisionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable 'commit' entry to the audit ledger when all governor checks pass.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitApplicationDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitApplicationDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable 'commit' entry to the audit ledger when all governor checks pass.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionTaken
 * @param {ActionParam.PrimitiveType<"string">} applicationId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decidedBy
 * @param {ActionParam.PrimitiveType<"timestamp">} [decisionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitApplicationDecision extends ActionDefinition<commitApplicationDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitApplicationDecision';
    description: "Appends an immutable 'commit' entry to the audit ledger when all governor checks pass.";
    displayName: 'Commit Application Decision';
    modifiedEntities: {
      AuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: commitApplicationDecision.ParamsDefinition;
    rid: 'ri.action.commit-application-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-application-decision';

    signatures: commitApplicationDecision.Signatures;
  };
  apiName: 'commitApplicationDecision';
  type: 'action';
  unsanitizedApiName: 'commit-application-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitApplicationDecision: commitApplicationDecision = {
  apiName: 'commitApplicationDecision',
  type: 'action',
  unsanitizedApiName: 'commit-application-decision',
  osdkMetadata: $osdkMetadata,
};
