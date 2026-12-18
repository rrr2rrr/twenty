import { recordIndexHasRecordsComponentSelector } from '@/object-record/record-index/states/selectors/recordIndexHasRecordsComponentSelector';
import { RecordTableNoRecordGroupRows } from '@/object-record/record-table/components/RecordTableNoRecordGroupRows';
import { RecordTableBody } from '@/object-record/record-table/record-table-body/components/RecordTableBody';
import { RecordTableBodyLoading } from '@/object-record/record-table/record-table-body/components/RecordTableBodyLoading';
import { RecordTableCellPortals } from '@/object-record/record-table/record-table-cell/components/RecordTableCellPortals';
import { RecordTableEmptyState } from '@/object-record/record-table/empty-state/components/RecordTableEmptyState';
import { RecordTableAggregateFooter } from '@/object-record/record-table/record-table-footer/components/RecordTableAggregateFooter';
import { recordTableBodyDisplayComponentSelector } from '@/object-record/record-table/states/selectors/recordTableBodyDisplayComponentSelector';
import { isRecordTableInitialLoadingComponentState } from '@/object-record/record-table/states/isRecordTableInitialLoadingComponentState';
import { RecordTableVirtualizedScrollEffect } from '@/object-record/record-table/virtualization/components/RecordTableVirtualizedScrollEffect';
import { useAtomComponentSelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentSelectorValue';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';

export const RecordTableNoRecordGroupBodyContent = () => {
  const recordTableHasRecords = useAtomComponentSelectorValue(
    recordIndexHasRecordsComponentSelector,
  );

  const isRecordTableInitialLoading = useAtomComponentStateValue(
    isRecordTableInitialLoadingComponentState,
  );

  const recordTableBodyDisplay = useAtomComponentSelectorValue(
    recordTableBodyDisplayComponentSelector,
  );

  if (recordTableBodyDisplay === 'loading') {
    return <RecordTableBodyLoading />;
  }

  // RecordTable keeps this body mounted for the tabs instead of showing its empty state
  if (recordTableBodyDisplay === 'empty-with-tabs') {
    return <RecordTableEmptyState />;
  }

  return (
    <>
      <RecordTableBody>
        <RecordTableNoRecordGroupRows />
        <RecordTableCellPortals />
      </RecordTableBody>
      {!isRecordTableInitialLoading && recordTableHasRecords && (
        <RecordTableAggregateFooter />
      )}
      <RecordTableVirtualizedScrollEffect />
    </>
  );
};
