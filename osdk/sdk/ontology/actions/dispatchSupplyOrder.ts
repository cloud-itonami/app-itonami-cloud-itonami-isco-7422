import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchSupplyOrder {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    estimatedDelivery: {
      displayName: 'EstimatedDelivery';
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
    itemDescription: {
      displayName: 'ItemDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderId: {
      displayName: 'OrderId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    orderStatus: {
      displayName: 'OrderStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantity: {
      displayName: 'Quantity';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scheduleId: {
      displayName: 'ScheduleId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    totalCost: {
      displayName: 'TotalCost';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Mark a supply order as dispatched and link it to the active service schedule.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly estimatedDelivery?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly itemDescription: ActionParam.PrimitiveType<'string'>;

    readonly orderId: ActionParam.PrimitiveType<'string'>;

    readonly orderStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantity: ActionParam.PrimitiveType<'integer'>;

    readonly scheduleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalCost?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a supply order as dispatched and link it to the active service schedule.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchSupplyOrder.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchSupplyOrder.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a supply order as dispatched and link it to the active service schedule.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [estimatedDelivery]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} itemDescription
 * @param {ActionParam.PrimitiveType<"string">} orderId
 * @param {ActionParam.PrimitiveType<"string">} orderStatus
 * @param {ActionParam.PrimitiveType<"integer">} quantity
 * @param {ActionParam.PrimitiveType<"string">} [scheduleId]
 * @param {ActionParam.PrimitiveType<"double">} [totalCost]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchSupplyOrder extends ActionDefinition<dispatchSupplyOrder.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchSupplyOrder';
    description: 'Mark a supply order as dispatched and link it to the active service schedule.';
    displayName: 'Dispatch Supply Order';
    modifiedEntities: {
      SupplyOrder: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchSupplyOrder.ParamsDefinition;
    rid: 'ri.action.dispatch-supply-order';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-supply-order';

    signatures: dispatchSupplyOrder.Signatures;
  };
  apiName: 'dispatchSupplyOrder';
  type: 'action';
  unsanitizedApiName: 'dispatch-supply-order';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchSupplyOrder: dispatchSupplyOrder = {
  apiName: 'dispatchSupplyOrder',
  type: 'action',
  unsanitizedApiName: 'dispatch-supply-order',
  osdkMetadata: $osdkMetadata,
};
