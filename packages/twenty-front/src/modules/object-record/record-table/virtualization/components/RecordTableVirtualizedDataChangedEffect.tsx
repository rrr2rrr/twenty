import { useDebouncedCallback } from 'use-debounce';

import { useListenToObjectRecordOperationBrowserEvent } from '@/browser-event/hooks/useListenToObjectRecordOperationBrowserEvent';
import { type ObjectRecordOperationBrowserEventDetail } from '@/browser-event/types/ObjectRecordOperationBrowserEventDetail';
import { useRecordIndexContextOrThrow } from '@/object-record/record-index/contexts/RecordIndexContext';
import { SSE_TABLE_DEBOUNCE_TIME_IN_MS_TO_AVOID_SSE_OWN_EVENTS_RACE_CONDITION } from '@/object-record/record-table/virtualization/constants/SseTableDebounceTimeInMsToAvoidSseOwnEventsRaceCondition';
import { useGetShouldResetTableVirtualizationForUpdateInputs } from '@/object-record/record-table/virtualization/hooks/useGetShouldResetTableVirtualizationForUpdateInputs';
import { useApplyRecordOperationToRows } from '@/object-record/record-table/virtualization/hooks/useApplyRecordOperationToRows';
import { RecordTableVisibleRowsRefreshContext } from '@/object-record/record-table/contexts/RecordTableVisibleRowsRefreshContext';

export const RecordTableVirtualizedDataChangedEffect = () => {
  const refreshVisibleRows =
    RecordTableVisibleRowsRefreshContext.useContextOrThrow();
  const { objectMetadataItem } = useRecordIndexContextOrThrow();
  const { getShouldResetTableVirtualizationForUpdateInputs } =
    useGetShouldResetTableVirtualizationForUpdateInputs();

  const {
    forgetAppliedDeletionOfRecords,
    insertRowForCreatedRecord,
    removeRowsOfDeletedRecords,
  } = useApplyRecordOperationToRows();

  const debouncedRefreshVisibleRows = useDebouncedCallback(
    refreshVisibleRows,
    SSE_TABLE_DEBOUNCE_TIME_IN_MS_TO_AVOID_SSE_OWN_EVENTS_RACE_CONDITION,
    { leading: false },
  );

  const handleObjectRecordOperation = (
    objectRecordOperationEventDetail: ObjectRecordOperationBrowserEventDetail,
  ) => {
    const objectRecordOperation = objectRecordOperationEventDetail.operation;

    switch (objectRecordOperation.type) {
      case 'update-one':
      case 'update-many': {
        const updateInputs =
          objectRecordOperation.type === 'update-one'
            ? [objectRecordOperation.result.updateInput]
            : objectRecordOperation.result.updateInputs;

        if (getShouldResetTableVirtualizationForUpdateInputs(updateInputs)) {
          debouncedRefreshVisibleRows();
        }

        return;
      }
      case 'create-one': {
        if (!insertRowForCreatedRecord(objectRecordOperation.createdRecord)) {
          debouncedRefreshVisibleRows();
        }

        return;
      }
      case 'delete-one':
      case 'delete-many': {
        const deletedRecordIds =
          objectRecordOperation.type === 'delete-one'
            ? [objectRecordOperation.deletedRecordId]
            : objectRecordOperation.deletedRecordIds;

        if (!removeRowsOfDeletedRecords(deletedRecordIds)) {
          debouncedRefreshVisibleRows();
        }

        return;
      }
      case 'restore-one':
      case 'restore-many': {
        const restoredRecords =
          objectRecordOperation.type === 'restore-one'
            ? [objectRecordOperation.restoredRecord]
            : objectRecordOperation.restoredRecords;

        forgetAppliedDeletionOfRecords(
          restoredRecords.map((record) => record.id),
        );
        debouncedRefreshVisibleRows();

        return;
      }
      default: {
        debouncedRefreshVisibleRows();
      }
    }
  };

  useListenToObjectRecordOperationBrowserEvent({
    onObjectRecordOperationBrowserEvent: handleObjectRecordOperation,
    objectMetadataItemId: objectMetadataItem.id,
  });

  return null;
};
