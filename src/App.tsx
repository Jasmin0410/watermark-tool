import { useState, useEffect } from "react";
import { useDropzone } from "react-dropzone";
import styled from "styled-components";
import WatermarkPreView from "./WatermarkPreView";

const DropzoneContainer = styled.section`
  border: 2px dashed #ccc;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
`;

function useLoadedImage(file: File | null) {
  const [loaded, setLoaded] = useState<{
    file: File;
    image: HTMLImageElement;
  } | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!file) return;

    let active = true;
    const reader = new FileReader();

    reader.onload = () => {
      if (!active || typeof reader.result !== "string") return;

      const loadedImage = new Image();
      loadedImage.onload = () => {
        if (active) {
          setError(false);
          setLoaded({ file, image: loadedImage });
        }
      };
      loadedImage.onerror = () => {
        if (active) {
          setLoaded(null);
          setError(true);
        }
      };
      loadedImage.src = reader.result;
    };
    reader.onerror = () => {
      if (active) {
        setLoaded(null);
        setError(true);
      }
    };
    reader.readAsDataURL(file);

    return () => {
      active = false;
      reader.abort();
    };
  }, [file]);

  if (!file) return { image: null, error: false, loading: false };

  const image = loaded?.file === file ? loaded.image : null;
  return { image, error, loading: !image && !error };
}

function App() {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { getRootProps, getInputProps } = useDropzone({
    accept: { "image/*": [] },
    multiple: true,
    onDrop: (acceptedFiles) => setImageFile(acceptedFiles[0] ?? null),
  });
  const { image, error, loading } = useLoadedImage(imageFile);

  return (
    <>
      <h3>Watermark Tool</h3>
      {image ? (
        <WatermarkPreView image={image} onDelete={() => setImageFile(null)} />
      ) : (
        <DropzoneContainer>
          <div {...getRootProps({ className: "dropzone" })}>
            <input {...getInputProps()} />
            <p>
              {loading
                ? "Loading image..."
                : error
                  ? "The selected file could not be loaded. Please choose another image."
                  : "Please drag and drop an image here, or tap to select an image"}
            </p>
          </div>
        </DropzoneContainer>
      )}
    </>
  );
}

export default App;
