import { recordTableBodyDisplayComponentSelector } from '@/object-record/record-table/states/selectors/recordTableBodyDisplayComponentSelector';
import { RecordTableVirtualizedJunctionDataChangedEffect } from '@/object-record/record-table/virtualization/components/RecordTableVirtualizedJunctionDataChangedEffect';
import { RecordTableVirtualizedSSESubscribeEffect } from '@/object-record/record-table/virtualization/components/RecordTableVirtualizedSSESubscribeEffect';
import { useAtomComponentSelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentSelectorValue';

export const RecordTableVirtualizedRowEffects = () => {
  const recordTableBodyDisplay = useAtomComponentSelectorValue(
    recordTableBodyDisplayComponentSelector,
  );

  if (recordTableBodyDisplay !== 'rows' && recordTableBodyDisplay !== 'empty') {
    return null;
  }

  return (
    <>
      <RecordTableVirtualizedJunctionDataChangedEffect />
      {recordTableBodyDisplay === 'rows' && (
        <RecordTableVirtualizedSSESubscribeEffect />
      )}
    </>
  );
};
