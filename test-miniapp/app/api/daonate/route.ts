import { NextResponse } from "next/server";
import { getDataSource } from "@/lib/data-source";
import { User } from "@/modules/users/entities/User.entity";
import { Charity } from "@/modules/config/entities/Charity.entity";
import { PointsLedger } from "@/modules/users/entities/PointsLedger.entity";
import { Donation } from "@/modules/users/entities/Donation.entity";
import { Like } from "typeorm";

export async function POST(req: Request) {
    try {
        const { phone, amount, charityName } = await req.json();
        const ds = await getDataSource();
        
        // Simple transaction for direct donation
        await ds.transaction(async mgr => {
            const user = await mgr.findOne(User, { where: { phone } });
            if(!user) throw new Error("User not found");
            
            const charity = await mgr.findOne(Charity, { where: { name: Like(`%${charityName}%`) } });
            const charityId = charity ? charity.id : 1;

            const debit = new PointsLedger();
            debit.userId = user.id;
            debit.points = -amount;
            debit.type = 'DONATION';
            debit.referenceId = `DONATE_TO_${charityId}`;
            await mgr.save(debit);

            const don = new Donation();
            don.userId = user.id;
            don.charityId = charityId;
            don.amount = amount;
            don.source = 'WIN_DONATION';
            await mgr.save(don);
        });

        return NextResponse.json({ success: true });
    } catch (e: any) { return NextResponse.json({ error: e.message }, { status: 500 }); }
}