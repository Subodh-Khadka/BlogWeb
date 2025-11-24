import { useState, useEffect } from "react";
import Button from "../Shared/Button/Button";
import { FaSave, FaTimes } from "react-icons/fa";

export default function PostForm({ post, onSave, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    if (post) {
      setTitle(post.title || "");
      setDescription(post.description || "");
      setImageFile(null);
      if (post.image) {
        setImagePreview(`https://localhost:7028${post.image}`);
      } else {
        setImagePreview(null);
      }
    } else {
      setTitle("");
      setDescription("");
      setImageFile(null);
      setImagePreview(null);
    }
  }, [post]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setImageFile(null);
      if (post && post.image) {
        setImagePreview(`https://localhost:7028${post.image}`);
      } else {
        setImagePreview(null);
      }
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const formData = new FormData();
    formData.append("Title", title);
    formData.append("Description", description);
    
    if (imageFile) formData.append("image", imageFile);
    
    onSave({
      id: post?.id,
      formData: formData,
    });
  };
  

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Title
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Image {post && !imageFile && (
            <span className="text-xs font-normal text-gray-500">(Optional - leave empty to keep existing image)</span>
          )}
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        {imagePreview && (
          <div className="mt-3">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-50 h-48 object-cover rounded-md border border-gray-200"
            />
            {post && !imageFile && (
              <p className="text-xs text-gray-500 mt-2">Current image - select a new file to replace it</p>
            )}
          </div>
        )}
      </div>

      <div className="flex gap-4 pt-4">
        <Button 
          type="submit" 
          variant="primary"
          className="flex items-center gap-2"
        >
          <FaSave />
          {post ? "Update" : "Create"}
        </Button>
        <Button 
          type="button" 
          variant="outline" 
          onClick={onCancel}
          className="flex items-center gap-2"
        >
          <FaTimes />
          Cancel
        </Button>
      </div>
    </form>
  );
}

