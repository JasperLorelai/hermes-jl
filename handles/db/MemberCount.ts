import {InferAttributes, InferCreationAttributes} from "sequelize";

import {Column, DataType, Model, Table} from "sequelize-typescript";

import type {ChartConfig} from "../../app/memberchart/ChartRenderer";

@Table({timestamps: false, modelName: "MemberCount"})
export default class MemberCount extends Model<InferAttributes<MemberCount>, InferCreationAttributes<MemberCount>> {

    @Column(DataType.STRING)
    declare name: string;

    @Column(DataType.INTEGER)
    declare count: number;

    @Column(DataType.DATE)
    declare date: Date;

    @Column(DataType.STRING)
    declare shortDate: string;
    
    public static async chart() {
        const chartConfig: ChartConfig = {categories: [], chartData: {}};
        const categories = new Set<string>();

        for (const data of (await MemberCount.findAll({order: [["date", "ASC"]]}))) {
            categories.add(data.shortDate);
            
            chartConfig.chartData[data.name] ??= [];
            chartConfig.chartData[data.name].push({category: data.shortDate, count: data.count});
        }
        
        chartConfig.categories = [...categories].map(category => ({category}));
        return chartConfig;
    }
    
}
