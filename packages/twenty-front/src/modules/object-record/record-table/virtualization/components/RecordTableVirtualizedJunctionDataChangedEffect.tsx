import { useListenToScopedRelationRecordOperation } from '@/object-record/record-column-scope/hooks/useListenToScopedRelationRecordOperation';
import { useListenToJunctionRecordOperation } from '@/object-record/record-table-widget/hooks/useListenToJunctionRecordOperation';
import { useRecordTableContextOrThrow } from '@/object-record/record-table/contexts/RecordTableContext';
import { SSE_TABLE_DEBOUNCE_TIME_IN_MS_TO_AVOID_SSE_OWN_EVENTS_RACE_CONDITION } from '@/object-record/record-table/virtualization/constants/SseTableDebounceTimeInMsToAvoidSseOwnEventsRaceCondition';
import { RecordTableVisibleRowsRefreshContext } from '@/object-record/record-table/contexts/RecordTableVisibleRowsRefreshContext';
import { useDebouncedCallback } from 'use-debounce';

export const RecordTableVirtualizedJunctionDataChangedEffect = () => {
  const { objectNameSingular } = useRecordTableContextOrThrow();

  const refreshVisibleRows =
    RecordTableVisibleRowsRefreshContext.useContextOrThrow();

  const debouncedRefreshVisibleRows = useDebouncedCallback(
    refreshVisibleRows,
    SSE_TABLE_DEBOUNCE_TIME_IN_MS_TO_AVOID_SSE_OWN_EVENTS_RACE_CONDITION,
    {
      leading: false,
    },
  );

  useListenToJunctionRecordOperation({
    onJunctionRecordOperation: debouncedRefreshVisibleRows,
  });

  useListenToScopedRelationRecordOperation({
    objectNameSingular,
    onScopedRelationRecordOperation: refreshVisibleRows,
    debounceTimeInMs:
      SSE_TABLE_DEBOUNCE_TIME_IN_MS_TO_AVOID_SSE_OWN_EVENTS_RACE_CONDITION,
  });

  return null;
};
