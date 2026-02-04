import { supabase } from "@/lib/supabase";
import type { User } from "@/store/authStore";

export const userApi = {
  // Get user profile
  getProfile: async (userId: string) => {
    const { data, error } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", userId)
      .single();
    
    if (error) throw new Error(error.message);
    return data;
  },

  // Update user profile
  updateProfile: async (userId: string, updates: Partial<User>) => {
    const { data, error } = await supabase
      .from("profiles")
      .update({
        username: updates.username,
        avatar: updates.avatar,
        updated_at: new Date().toISOString(),
      })
      .eq("id", userId)
      .select()
      .single();
    
    if (error) throw new Error(error.message);
    
    // Return user in expected format
    return {
      id: data.id,
      email: data.email,
      username: data.username,
      avatar: data.avatar,
      createdAt: data.created_at,
    };
  },

  // Get user achievements
  getAchievements: async (userId: string) => {
    // TODO: Implement achievements with Supabase
    throw new Error("getAchievements not yet implemented with Supabase");
  },

  // Get user statistics
  getStats: async (userId: string) => {
    // TODO: Implement stats with Supabase
    throw new Error("getStats not yet implemented with Supabase");
  },

  // Get quality radar data
  getQualityRadar: async (userId: string) => {
    // TODO: Implement quality radar with Supabase
    throw new Error("getQualityRadar not yet implemented with Supabase");
  },

  // Update avatar
  uploadAvatar: async (userId: string, file: File) => {
    // Upload to Supabase Storage
    const fileExt = file.name.split('.').pop();
    const fileName = `${userId}/${Math.random()}.${fileExt}`;
    const filePath = `avatars/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('avatars')
      .upload(filePath, file);

    if (uploadError) {
      throw new Error(`Upload error: ${uploadError.message}`);
    }

    // Get public URL
    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath);

    // Update profile with new avatar URL
    const { error: updateError } = await supabase
      .from("profiles")
      .update({ avatar: data.publicUrl })
      .eq("id", userId);

    if (updateError) {
      throw new Error(`Update error: ${updateError.message}`);
    }

    return { avatar: data.publicUrl };
  },
};
