import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export const uploadImage = async (
  file: File,
  path: string
): Promise<string> => {
  const fileExt = file.name.split(".").pop();
  const fileName = `${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = `${path}/${fileName}`;

  const { error: uploadError, data } = await supabase.storage
    .from("products")
    .upload(filePath, file);

  if (uploadError) {
    throw new Error("Error uploading image");
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from("products").getPublicUrl(filePath);

  return publicUrl;
};
