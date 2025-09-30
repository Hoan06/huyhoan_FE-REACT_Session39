import type { ChangeEvent } from "react";
import { useState } from "react";
import axios from "axios";

export default function UploadFile() {
  const [files, setFiles] = useState<File[]>([]);
  const [imgs, setImgs] = useState<string[]>([]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files) {
      setFiles(Array.from(e.target.files));
    }
  }

  async function handleClick() {
    if (files.length === 0) return;

    try {
      const uploadPromises = files.map(async (file) => {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", "ex_react");

        const res = await axios.post(
          "https://api.cloudinary.com/v1_1/dll6mpwhk/image/upload",
          data
        );
        return res.data.secure_url;
      });

      const urls = await Promise.all(uploadPromises);
      setImgs(urls);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div>
      <input type="file" multiple onChange={handleChange} />
      <br />
      <button onClick={handleClick}>Upload All</button>
      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {imgs.map((url, i) => (
          <img key={i} src={url} alt={`Uploaded ${i}`} width={150} />
        ))}
      </div>
    </div>
  );
}
