import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace runGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkName: {
      displayName: 'CheckName';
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isHardViolation: {
      displayName: 'IsHardViolation';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    priorityOrder: {
      displayName: 'PriorityOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    resultStatus: {
      displayName: 'ResultStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
   * Evaluates a single governor check against the current application state and records the result.
   */
  export interface Params {
    readonly checkName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHardViolation: ActionParam.PrimitiveType<'boolean'>;

    readonly priorityOrder: ActionParam.PrimitiveType<'integer'>;

    readonly resultStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a single governor check against the current application state and records the result.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: runGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<runGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a single governor check against the current application state and records the result.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checkName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isHardViolation
 * @param {ActionParam.PrimitiveType<"integer">} priorityOrder
 * @param {ActionParam.PrimitiveType<"string">} [resultStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface runGovernorCheck extends ActionDefinition<runGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'runGovernorCheck';
    description: 'Evaluates a single governor check against the current application state and records the result.';
    displayName: 'Run Governor Compliance Check';
    modifiedEntities: {
      GovernorCheck: {
        created: true;
        modified: false;
      };
    };
    parameters: runGovernorCheck.ParamsDefinition;
    rid: 'ri.action.run-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'run-governor-check';

    signatures: runGovernorCheck.Signatures;
  };
  apiName: 'runGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'run-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const runGovernorCheck: runGovernorCheck = {
  apiName: 'runGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'run-governor-check',
  osdkMetadata: $osdkMetadata,
};
