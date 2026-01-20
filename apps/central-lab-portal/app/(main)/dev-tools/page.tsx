import { Suspense } from 'react';

import TranslationEditor from '@dt/devtools/translation-editor-simple';

import { loadTranslationFiles } from './actions';

export default async function DevToolsPage() {
  // Load files on the server
  const initialFiles = await loadTranslationFiles();

  return (
    <div>
      <Suspense fallback={<>Loading Translation Editor...</>}>
        <TranslationEditor initialFiles={initialFiles} />
      </Suspense>
    </div>
  );
}
