import { supabase } from "@/services/supabase/client";
import { Stagione } from "@/types/models";

export class StagioneService {
  private static instance: StagioneService;

  private constructor() {}

  static getInstance(): StagioneService {
    if (!StagioneService.instance) {
      StagioneService.instance = new StagioneService();
    }
    return StagioneService.instance;
  }

  async getAllByLegaId(legaId: string): Promise<Stagione[]> {
    const { data, error } = await supabase
      .from("stagioni")
      .select("*")
      .eq("lega_id", legaId)
      .order("creato_il", { ascending: false });

    if (error) throw error;
    return data || [];
  }

  async getActiveByLegaId(legaId: string): Promise<Stagione | null> {
    const { data, error } = await supabase
      .from("stagioni")
      .select("*")
      .eq("lega_id", legaId)
      .eq("terminata", false)
      .single();

    // It's possible to have no active season, so we handle null without error if just no rows found
    if (error && error.code !== "PGRST116") throw error;
    return data;
  }

  async create(
    stagione: Omit<Stagione, "id" | "creato_il" | "terminata">
  ): Promise<Stagione> {
    const { data, error } = await supabase
      .from("stagioni")
      .insert([stagione])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: string, updates: Partial<Stagione>): Promise<Stagione> {
    const { data, error } = await supabase
      .from("stagioni")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}

export const stagioneService = StagioneService.getInstance();
