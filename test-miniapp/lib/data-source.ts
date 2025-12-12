import "reflect-metadata";
import { DataSource } from "typeorm";

// Import all entities
import { User } from "@/modules/users/entities/User.entity";
import { PointsLedger } from "@/modules/users/entities/PointsLedger.entity";
import { Donation } from "@/modules/users/entities/Donation.entity";
import { SpinCampaign } from "@/modules/game/entities/SpinCampaign.entity";
import { SpinSegment } from "@/modules/game/entities/SpinSegment.entity";
import { Prize } from "@/modules/game/entities/Prize.entity";
import { SpinHistory } from "@/modules/game/entities/SpinHistory.entity";
import { Charity } from "@/modules/config/entities/Charity.entity";
import { CustomerCategory } from "@/modules/config/entities/CustomerCategory.entity";
import { PrizeType } from "@/modules/config/entities/PrizeType.entity";
import { PrizeCategory } from "@/modules/config/entities/PrizeCategory.entity";

// Singleton instance
export const AppDataSource = new DataSource({
    type: "mysql", 
    host: "localhost",
    port: 3306,
    username: "root",
    password: "",
    database: "bank_reward_db",
    
    // --- FIX IS HERE ---
    synchronize: false, // Set to FALSE because tables already exist
    logging: false,
    
    entities: [
        User, 
        PointsLedger, 
        Donation, 
        SpinCampaign, 
        SpinSegment, 
        Prize, 
        SpinHistory, 
        Charity, 
        CustomerCategory, 
        PrizeType,
        PrizeCategory
    ],
});

// GLOBAL CACHE FOR NEXT.JS HOT RELOADING
const globalForTypeORM = global as unknown as { dataSource: DataSource };

export const getDataSource = async () => {
    if (globalForTypeORM.dataSource?.isInitialized) {
        return globalForTypeORM.dataSource;
    }

    if (AppDataSource.isInitialized) {
        return AppDataSource;
    }

    try {
        await AppDataSource.initialize();
        console.log("✅ Database Connected");
        globalForTypeORM.dataSource = AppDataSource;
    } catch (error) {
        console.error("❌ DB Init Failed:", error);
    }
    
    return AppDataSource;
};