import { createRequiredContext } from '~/utils/createRequiredContext';

const [Provider, useContextOrThrow] = createRequiredContext<
  () => Promise<void>
>('RecordTableVisibleRowsRefreshContext');

export const RecordTableVisibleRowsRefreshContext = {
  Provider,
  useContextOrThrow,
};
