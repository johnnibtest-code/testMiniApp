import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { SpinSegment } from "@/modules/game/entities/SpinSegment.entity";

export async function POST(req: Request) {
    try {
        const { campaignId } = await req.json();
        const ds = await getDataSource();
        const segments = await ds.getRepository(SpinSegment).find({
            where: { campaignId },
            order: { id: "ASC" }
        });
        return NextResponse.json({ segments: segments.map(s => s.segmentName) });
    } catch (e) { return NextResponse.json({ error: "Error" }, { status: 500 }); }
}