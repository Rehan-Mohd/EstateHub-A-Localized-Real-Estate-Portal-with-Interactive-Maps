import React from 'react';

export default function PropertyImageUpload({ files, setFiles }) {
  const handleChange = (event) => {
    setFiles(Array.from(event.target.files || []));
  };

  return (
    <div className="md:col-span-2">
      <label className="mb-1 block text-sm font-medium">Images</label>
      <input type="file" multiple accept="image/*" onChange={handleChange} className="w-full rounded border px-3 py-2" />
      {files.length > 0 && (
        <p className="mt-2 text-sm text-slate-500">{files.length} image(s) selected</p>
      )}
    </div>
  );
}
