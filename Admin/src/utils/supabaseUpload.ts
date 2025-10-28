// Supabase image upload utility for admin panel

const SUPABASE_URL = 'https://mpmrnxbdbouauyphqgic.supabase.co';
const BUCKET_NAME = 'services-photos';

/**
 * Upload image file to Supabase storage
 * @param file - Image file to upload
 * @param folderPath - Optional folder path (e.g., 'landing-page-services')
 * @returns Object with path and publicUrl
 */
export const uploadImageToSupabase = async (
  file: File,
  folderPath: string = 'landing-page-services'
): Promise<{ path: string; publicUrl: string }> => {
  try {
    const fileName = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}-${file.name}`;
    const filePath = `${folderPath}/${fileName}`;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('path', filePath);
    formData.append('bucket', BUCKET_NAME);

    console.log('Starting image upload:', { fileName, filePath, fileSize: file.size });

  const response = await fetch(`${import.meta.env.VITE_API_URL}/api/upload/supabase`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
      },
      body: formData,
    });

    console.log('Upload response status:', response.status);

    const data = await response.json();
    console.log('Upload response data:', data);

    if (!response.ok) {
      const errorMsg = data.message || `Upload failed with status ${response.status}`;
      console.error('Upload failed:', errorMsg);
      throw new Error(errorMsg);
    }

    return {
      path: filePath,
      publicUrl: `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${filePath}`,
    };
  } catch (error) {
    console.error('Error uploading to Supabase:', error);
    throw error;
  }
};

/**
 * Delete image from Supabase storage
 * @param imageUrl - Full URL or file path to delete
 */
export const deleteImageFromSupabase = async (imageUrl: string): Promise<void> => {
  try {
    // Extract file path from URL if it's a full URL
    let filePath = imageUrl;
    if (imageUrl.includes(BUCKET_NAME)) {
      filePath = imageUrl.split(`${BUCKET_NAME}/`)[1];
    }

    const baseUrl = import.meta.env.VITE_API_URL;
    const response = await fetch(`${baseUrl}/api/upload/supabase`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('adminToken')}`,
      },
      body: JSON.stringify({
        path: filePath,
        bucket: BUCKET_NAME,
      }),
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.message || 'Delete failed');
    }
  } catch (error) {
    console.error('Error deleting from Supabase:', error);
    throw error;
  }
};
