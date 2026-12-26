import { supabase } from "@/services/supabase/client";
import { Giocatore } from "@/types/models";

export class GiocatoreService {
  private static instance: GiocatoreService;

  private constructor() {}

  static getInstance(): GiocatoreService {
    if (!GiocatoreService.instance) {
      GiocatoreService.instance = new GiocatoreService();
    }
    return GiocatoreService.instance;
  }

  async getAllByLegaId(legaId: string): Promise<Giocatore[]> {
    const { data, error } = await supabase
      .from("giocatori")
      .select("*")
      .eq("lega_id", legaId)
      .order("nome", { ascending: true });

    if (error) throw error;
    return data || [];
  }

  async getById(id: string): Promise<Giocatore | null> {
    const { data, error } = await supabase
      .from("giocatori")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;
    return data;
  }

  async create(
    giocatore: Omit<Giocatore, "id" | "creato_il">
  ): Promise<Giocatore> {
    const { data, error } = await supabase
      .from("giocatori")
      .insert([giocatore])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: string, updates: Partial<Giocatore>): Promise<Giocatore> {
    const { data, error } = await supabase
      .from("giocatori")
      .update(updates)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async delete(id: string): Promise<void> {
    const { error } = await supabase.from("giocatori").delete().eq("id", id);

    if (error) throw error;
  }
}

export const giocatoreService = GiocatoreService.getInstance();
