import { authService } from "./auth";
import { legaService } from "./lega";
import { giocatoreService } from "./giocatore";
import { partitaService } from "./partita";
import { stagioneService } from "./stagione";
import { giocatoriPartitaService } from "./giocatoriPartita";

export class ApiClient {
  private static instance: ApiClient;

  public auth = authService;
  public lega = legaService;
  public giocatore = giocatoreService;
  public partita = partitaService;
  public stagione = stagioneService;
  public giocatoriPartita = giocatoriPartitaService;

  private constructor() {}

  public static getInstance(): ApiClient {
    if (!ApiClient.instance) {
      ApiClient.instance = new ApiClient();
    }
    return ApiClient.instance;
  }
}

export const api = ApiClient.getInstance();
