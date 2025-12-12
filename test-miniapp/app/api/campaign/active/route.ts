import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { CampaignService } from "@/modules/game/services/Campaign.service";

export async function POST(req: Request) {
    try {
        const { phone } = await req.json();
        const dataSource = await getDataSource();
        
        // This service handles the "Gold User vs Standard User" logic
        const campaignService = new CampaignService(dataSource);
        const result = await campaignService.findBestForUser(phone);

        return NextResponse.json(result);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 404 });
    }
}