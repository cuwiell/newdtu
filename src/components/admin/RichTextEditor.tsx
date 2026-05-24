import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { supabase } from "@/lib/supabase";

interface EditorProps {
  content: string;
  onChange: (html: string) => void;
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) return null;

  const addImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileName = `news_img_${Date.now()}.jpg`;
    const { data, error } = await supabase.storage.from("news").upload(fileName, file);
    
    if (error) {
      alert("Image upload failed: " + error.message);
      return;
    }

    const { data: publicUrlData } = supabase.storage.from("news").getPublicUrl(data.path);
    editor.chain().focus().setImage({ src: publicUrlData.publicUrl }).run();
  };

  return (
    <div className="flex flex-wrap gap-2 p-2 bg-surface border border-border rounded-t-lg mb-0.5">
      <button onClick={() => editor.chain().focus().toggleBold().run()} className={`p-1 px-2 rounded ${editor.isActive('bold') ? 'bg-primary text-primary-foreground' : 'hover:bg-background'}`}>Bold</button>
      <button onClick={() => editor.chain().focus().toggleItalic().run()} className={`p-1 px-2 rounded ${editor.isActive('italic') ? 'bg-primary text-primary-foreground' : 'hover:bg-background'}`}>Italic</button>
      <button onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={`p-1 px-2 rounded ${editor.isActive('heading', { level: 1 }) ? 'bg-primary text-primary-foreground' : 'hover:bg-background'}`}>H1</button>
      <button onClick={() => editor.chain().focus().toggleBulletList().run()} className={`p-1 px-2 rounded ${editor.isActive('bulletList') ? 'bg-primary text-primary-foreground' : 'hover:bg-background'}`}>List</button>
      <label className="p-1 px-2 rounded hover:bg-background cursor-pointer">
        Image
        <input type="file" accept="image/*" onChange={addImage} className="hidden" />
      </label>
    </div>
  );
};

export const RichTextEditor = ({ content, onChange }: EditorProps) => {
  const editor = useEditor({
    extensions: [StarterKit, Image],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  return (
    <div className="border border-border rounded-lg">
      <MenuBar editor={editor} />
      <EditorContent editor={editor} className="p-3 bg-background min-h-[300px] prose prose-invert max-w-none" />
    </div>
  );
};
