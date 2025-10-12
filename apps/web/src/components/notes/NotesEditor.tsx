import React, { useMemo } from 'react';
import { EditorContent, useEditor } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Button } from '@/components/ui/Button';

export const NotesEditor: React.FC<{ initial?: string; onSave: (content: string) => void }> = ({ initial = '', onSave }) => {
  const editor = useEditor({ extensions: [StarterKit], content: initial });
  const disabled = useMemo(() => !editor, [editor]);

  return (
    <div className="card glass-dark">
      <div className="flex gap-2 mb-2">
        <Button onClick={() => editor?.chain().focus().toggleBold().run()} disabled={disabled}>Bold</Button>
        <Button onClick={() => editor?.chain().focus().toggleItalic().run()} disabled={disabled}>Italic</Button>
        <Button onClick={() => editor?.chain().focus().toggleBulletList().run()} disabled={disabled}>Bullets</Button>
        <div className="flex-1" />
        <Button variant="primary" onClick={() => onSave(editor?.getHTML() || '')}>Guardar</Button>
      </div>
      <div className="prose prose-invert max-w-none">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};
