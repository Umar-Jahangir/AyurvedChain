'use strict';

const { Contract } = require('fabric-contract-api');

class TraceabilityContract extends Contract {

    // Record a new harvest
    async RecordHarvest(ctx, collectionId, farmerId, speciesName, quantity, unit, latitude, longitude, collectedAt) {
        console.log(`Recording harvest: ${collectionId}`);

        const harvest = {
            collectionId,
            farmerId,
            speciesName,
            quantity: parseFloat(quantity),
            unit,
            latitude: parseFloat(latitude),
            longitude: parseFloat(longitude),
            collectedAt,
            docType: 'harvest'
        };

        await ctx.stub.putState(collectionId, Buffer.from(JSON.stringify(harvest)));
        return JSON.stringify(harvest);
    }

    // Query a single harvest
    async QueryHarvest(ctx, collectionId) {
        const harvestBytes = await ctx.stub.getState(collectionId);
        if (!harvestBytes || harvestBytes.length === 0) {
            throw new Error(`Harvest ${collectionId} does not exist`);
        }
        return harvestBytes.toString();
    }

    // Query all harvests
    async QueryAllHarvests(ctx) {
        const iterator = await ctx.stub.getStateByRange('', '');
        const results = [];

        while (true) {
            const res = await iterator.next();
            if (res.value && res.value.value.toString()) {
                try {
                    results.push(JSON.parse(res.value.value.toString()));
                } catch (err) {
                    console.error(err);
                }
            }
            if (res.done) {
                await iterator.close();
                break;
            }
        }
        return JSON.stringify(results);
    }
}

module.exports = TraceabilityContract;
