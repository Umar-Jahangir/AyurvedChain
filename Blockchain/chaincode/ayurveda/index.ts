// AYURVEDCHAIN/blockchain/chaincode/ayurveda/index.ts
import { Context, Contract } from "fabric-contract-api";

interface CollectionEvent {
  id: string;
  farmerId: string;
  speciesName: string;
  quantity: number;
  unit: string;
  latitude: string;
  longitude: string;
  timestamp: string;
}

interface Batch {
  id: string;
  batchCode: string;
  speciesName: string;
  totalWeight: number;
  unit: string;
  status: string;
  createdAt: string;
}

interface ProvenanceLog {
  id: string;
  batchId: string;
  collectionEventId: string;
  action: string;
  details: string;
  timestamp: string;
}

export class AyurvedaContract extends Contract {
  constructor() {
    super("AyurvedaContract");
  }

  async initLedger(ctx: Context) {
    console.log("🌱 Ayurveda Ledger Initialized");
  }

  // ✅ Collection Event
  async createCollectionEvent(
    ctx: Context,
    id: string,
    farmerId: string,
    speciesName: string,
    quantity: string,
    unit: string,
    latitude: string,
    longitude: string,
    timestamp: string
  ) {
    const event: CollectionEvent = {
      id,
      farmerId,
      speciesName,
      quantity: parseFloat(quantity),
      unit,
      latitude,
      longitude,
      timestamp,
    };
    await ctx.stub.putState(id, Buffer.from(JSON.stringify(event)));
    return JSON.stringify(event);
  }

  async getCollectionEvent(ctx: Context, id: string) {
    const data = await ctx.stub.getState(id);
    if (!data || data.length === 0) throw new Error(`CollectionEvent ${id} not found`);
    return data.toString();
  }

  // ✅ Batch
  async createBatch(
    ctx: Context,
    id: string,
    batchCode: string,
    speciesName: string,
    totalWeight: string,
    unit: string,
    status: string,
    createdAt: string
  ) {
    const batch: Batch = {
      id,
      batchCode,
      speciesName,
      totalWeight: parseFloat(totalWeight),
      unit,
      status,
      createdAt,
    };
    await ctx.stub.putState(id, Buffer.from(JSON.stringify(batch)));
    return JSON.stringify(batch);
  }

  async getBatch(ctx: Context, id: string) {
    const data = await ctx.stub.getState(id);
    if (!data || data.length === 0) throw new Error(`Batch ${id} not found`);
    return data.toString();
  }

  // ✅ Provenance
  async createProvenanceLog(
    ctx: Context,
    id: string,
    batchId: string,
    collectionEventId: string,
    action: string,
    details: string,
    timestamp: string
  ) {
    const log: ProvenanceLog = {
      id,
      batchId,
      collectionEventId,
      action,
      details,
      timestamp,
    };
    await ctx.stub.putState(id, Buffer.from(JSON.stringify(log)));
    return JSON.stringify(log);
  }

  async getProvenanceLog(ctx: Context, id: string) {
    const data = await ctx.stub.getState(id);
    if (!data || data.length === 0) throw new Error(`ProvenanceLog ${id} not found`);
    return data.toString();
  }
}

export const contracts: any[] = [AyurvedaContract];
