import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import createToolbarPlugin from 'draft-js-static-toolbar-plugin';
import 'draft-js/dist/Draft.css';
import 'draft-js-static-toolbar-plugin/lib/plugin.css';

const toolbarPlugin = createToolbarPlugin();
const { Toolbar } = toolbarPlugin;

const RichTextEditor: React.FC = () => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
  };

  const saveContent = () => {
    const content = convertToRaw(editorState.getCurrentContent());
    console.log('Saved content:', JSON.stringify(content));
    // Save content to the backend
  };

  return (
    <div className="p-4 border rounded-md">
      <Toolbar />
      <Editor 
        editorState={editorState} 
        onChange={handleEditorChange} 
        plugins={[toolbarPlugin]} 
        ariaLabel="Rich Text Editor"
      />
      <button 
        className="mt-2 px-4 py-2 bg-blue-500 text-white rounded" 
        onClick={saveContent} 
        aria-label="Save Content"
      >
        Save
      </button>
    </div>
  );
};

export default RichTextEditor;
