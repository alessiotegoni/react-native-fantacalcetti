import { supabase } from "@/services/supabase/client";
import { Partita } from "@/types/models";

export class PartitaService {
  private static instance: PartitaService;

  private constructor() {}

  static getInstance(): PartitaService {
    if (!PartitaService.instance) {
      PartitaService.instance = new PartitaService();
    }
    return PartitaService.instance;
  }

  async getAllByLegaId(legaId: string): Promise<Partita[]> {
    const { data, error } = await supabase
      .from("partite")
      .select("*")
      .eq("lega_id", legaId)
      .order("data", { ascending: false });

    if (error) throw error;
    return data || [];
  }

  async getById(id: string): Promise<Partita | null> {
    const { data, error } = await supabase
      .from("partite")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  }

  async create(
    partita: Omit<Partita, "id" | "creato_il" | "terminata">
  ): Promise<Partita> {
    const { data, error } = await supabase
      .from("partite")
      .insert([partita])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: string, updates: Partial<Partita>): Promise<Partita> {
    const { data, error } = await supabase
      .from("partite")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("partite").delete().eq("id", id);

    if (error) throw error;
  }
}

export const partitaService = PartitaService.getInstance();
