import { useStableCallback } from '@base-ui/utils/useStableCallback';
import { type ReactNode } from 'react';

import { useRecordTableContextOrThrow } from '@/object-record/record-table/contexts/RecordTableContext';
import { RecordTableVisibleRowsRefreshContext } from '@/object-record/record-table/contexts/RecordTableVisibleRowsRefreshContext';
import { useResetVirtualizationBecauseDataChanged } from '@/object-record/record-table/virtualization/hooks/useResetVirtualizationBecauseDataChanged';

type RecordTableVisibleRowsRefreshProviderProps = {
  children: ReactNode;
};

export const RecordTableVisibleRowsRefreshProvider = ({
  children,
}: RecordTableVisibleRowsRefreshProviderProps) => {
  const { objectNameSingular } = useRecordTableContextOrThrow();
  const { resetVirtualizationBecauseDataChanged } =
    useResetVirtualizationBecauseDataChanged(objectNameSingular);
  const refreshVisibleRows = useStableCallback(
    resetVirtualizationBecauseDataChanged,
  );

  return (
    <RecordTableVisibleRowsRefreshContext.Provider value={refreshVisibleRows}>
      {children}
    </RecordTableVisibleRowsRefreshContext.Provider>
  );
};
