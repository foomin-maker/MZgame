/*:
 * @target MZ
 * @plugindesc 体防具スロットを空にできない（外すとID2を装備）
 * @author ---
 */

(() => {
    const ACTOR_ID = 1;   // 主人公
    const BARE_ARMOR_ID = 2; // 防具ID

    const _Game_Actor_changeEquip = Game_Actor.prototype.changeEquip;
    Game_Actor.prototype.changeEquip = function(slotId, item) {
        // 元の処理
        _Game_Actor_changeEquip.call(this, slotId, item);

        // 主人公以外は対象外
        if (this.actorId() !== ACTOR_ID) return;

        const slots = this.equipSlots();
        const armor = $dataArmors[BARE_ARMOR_ID];
        if (!armor) return;

        // 「体防具スロット」かどうか
        if (slots[slotId] === armor.etypeId) {
            // 体防具が外された（null）場合
            if (!this.equips()[slotId]) {
                this.forceChangeEquip(slotId, armor);
            }
        }
    };
})();
