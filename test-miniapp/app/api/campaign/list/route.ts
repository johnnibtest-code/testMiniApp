import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { SpinCampaign } from "@/modules/game/entities/SpinCampaign.entity";

export async function GET() {
    try {
        const ds = await getDataSource();
        const campaigns = await ds.getRepository(SpinCampaign).find({ where: { isActive: 1 } });
        return NextResponse.json({ campaigns });
    } catch (e) { return NextResponse.json({ error: "Error" }, { status: 500 }); }
}