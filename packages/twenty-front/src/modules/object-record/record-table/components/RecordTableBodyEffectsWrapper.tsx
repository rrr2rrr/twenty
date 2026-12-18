import { memo, type RefObject } from 'react';

import { RecordTableDeactivateRecordTableRowEffect } from '@/object-record/record-table/components/RecordTableDeactivateRecordTableRowEffect';
import { RecordTableEmptyHasNewRecordEffect } from '@/object-record/record-table/components/RecordTableEmptyHasNewRecordEffect';
import { RecordSelectionEscapeHotkeyEffect } from '@/object-record/record-selection/components/RecordSelectionEscapeHotkeyEffect';
import { RecordTableBodyFocusClickOutsideEffect } from '@/object-record/record-table/record-table-body/components/RecordTableBodyFocusClickOutsideEffect';
import { RecordTableBodyFocusKeyboardEffect } from '@/object-record/record-table/record-table-body/components/RecordTableBodyFocusKeyboardEffect';
import { RecordTableRecordGroupBodyEffects } from '@/object-record/record-table/record-table-body/components/RecordTableRecordGroupBodyEffects';
import { RecordTableRecordGroupsSSESubscribeEffect } from '@/object-record/record-table/record-table-body/components/RecordTableRecordGroupsSSESubscribeEffect';
import { RecordTableNoRecordGroupScrollToPreviousRecordEffect } from '@/object-record/record-table/virtualization/components/RecordTableNoRecordGroupScrollToPreviousRecordEffect';
import { RecordTableVisibleRowsRefreshProvider } from '@/object-record/record-table/virtualization/components/RecordTableVisibleRowsRefreshProvider';
import { RecordTableVirtualizedRowEffects } from '@/object-record/record-table/virtualization/components/RecordTableVirtualizedRowEffects';
import { RecordTableVirtualizedInitialDataLoadEffect } from '@/object-record/record-table/virtualization/components/RecordTableVirtualizedInitialDataLoadEffect';
import { RecordTableVirtualizedDataChangedEffect } from '@/object-record/record-table/virtualization/components/RecordTableVirtualizedDataChangedEffect';
import { RecordTableVirtualizedFieldMetadataUpdateEffect } from '@/object-record/record-table/virtualization/components/RecordTableVirtualizedFieldMetadataUpdateEffect';

type RecordTableBodyEffectsWrapperProps = {
  hasRecordGroups: boolean;
  tableBodyRef: RefObject<HTMLDivElement | null>;
};

export const RecordTableBodyEffectsWrapper = memo(
  ({ hasRecordGroups, tableBodyRef }: RecordTableBodyEffectsWrapperProps) => (
    <>
      {hasRecordGroups ? (
        <>
          <RecordTableRecordGroupBodyEffects />
          <RecordTableRecordGroupsSSESubscribeEffect />
        </>
      ) : (
        <>
          <RecordTableEmptyHasNewRecordEffect />
          <RecordTableNoRecordGroupScrollToPreviousRecordEffect />
          <RecordTableVisibleRowsRefreshProvider>
            <RecordTableVirtualizedInitialDataLoadEffect />
            <RecordTableVirtualizedDataChangedEffect />
            <RecordTableVirtualizedFieldMetadataUpdateEffect />
            <RecordTableVirtualizedRowEffects />
          </RecordTableVisibleRowsRefreshProvider>
        </>
      )}
      <RecordSelectionEscapeHotkeyEffect />
      <RecordTableBodyFocusKeyboardEffect />
      <RecordTableBodyFocusClickOutsideEffect tableBodyRef={tableBodyRef} />
      <RecordTableDeactivateRecordTableRowEffect />
    </>
  ),
);
