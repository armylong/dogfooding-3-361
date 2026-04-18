import { CARD_TYPES } from './config.js';

export class CardValidator {
    static getType(cards) {
        if (!cards || cards.length === 0) return null;

        const values = cards.map(c => c.value).sort((a, b) => a - b);
        const counts = {};
        for (const v of values) {
            counts[v] = (counts[v] || 0) + 1;
        }

        const countValues = Object.values(counts).sort((a, b) => b - a);
        const uniqueValues = Object.keys(counts).map(Number).sort((a, b) => a - b);

        // 单张
        if (cards.length === 1) {
            return { type: CARD_TYPES.SINGLE, value: values[0] };
        }

        // 对子
        if (cards.length === 2 && countValues[0] === 2) {
            return { type: CARD_TYPES.PAIR, value: values[0] };
        }

        // 三张及以上相同点数（够级/挂）
        if (cards.length >= 3 && countValues.every(c => c === countValues[0])) {
            // 所有牌点数相同
            if (uniqueValues.length === 1) {
                if (countValues[0] >= 6) {
                    return { type: CARD_TYPES.GOUJI, value: uniqueValues[0], count: countValues[0] };
                }
                return { type: CARD_TYPES.TRIPLE, value: uniqueValues[0], count: cards.length };
            }
        }

        // 炸弹（四张相同）
        if (cards.length === 4 && countValues[0] === 4) {
            return { type: CARD_TYPES.BOMB, value: uniqueValues[0] };
        }

        return null;
    }

    static canBeat(cards, type, lastCards, lastType) {
        if (!lastType) return true;

        // 炸弹可以打任何非炸弹牌
        if (type.type === CARD_TYPES.BOMB) {
            if (lastType.type !== CARD_TYPES.BOMB) return true;
            return type.value > lastType.value;
        }

        // 非炸弹不能打炸弹
        if (lastType.type === CARD_TYPES.BOMB) return false;

        // 类型必须相同
        if (type.type !== lastType.type) return false;

        // 够级需要张数相同且点数更大
        if (type.type === CARD_TYPES.GOUJI) {
            return type.count === lastType.count && type.value > lastType.value;
        }

        // 其他类型（单张、对子、三张）需要张数相同且点数更大
        if (type.count && lastType.count && type.count !== lastType.count) {
            return false;
        }

        return type.value > lastType.value;
    }
}
