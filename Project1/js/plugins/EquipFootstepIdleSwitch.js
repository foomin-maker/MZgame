/*:
 * @target MZ
 * @plugindesc 防具によって通常・静止中のグラを切り替え（安定版）
 * @author トリアコンタン
 *
 * @help
 * 防具のメモ欄：
 * <EquipCharacter: ファイル名, インデックス>
 * <IdleCharacter: ファイル名, インデックス>
 */

(() => {
  const getTaggedCharacterInfo = (item, tag) => {
    if (!item || !item.meta) return null;
    const value = item.meta[tag];
    if (!value) return null;
    const [name, index] = value.split(",").map(s => s.trim());
    return { name, index: Number(index || 0) };
  };

  const getEquippedArmorCharacterInfo = (tag) => {
    const actor = $gameParty.leader();
    if (!actor) return null;

    const armors = actor.armors();
    for (const armor of armors) {
      const info = getTaggedCharacterInfo(armor, tag);
      if (info) return info;
    }
    return null;
  };

  const _Game_Player_initialize = Game_Player.prototype.initialize;
  Game_Player.prototype.initialize = function () {
    _Game_Player_initialize.call(this);
    this._originalCharacterName = "";
    this._originalCharacterIndex = 0;
    this._currentEquipName = "";
    this._idleStepAnime = false;
  };

  const _Game_Player_update = Game_Player.prototype.update;
  Game_Player.prototype.update = function (sceneActive) {
    _Game_Player_update.call(this, sceneActive);
    this._updateEquipAndIdleCharacter();
  };

  Game_Player.prototype._updateEquipAndIdleCharacter = function () {
    const equipInfo = getEquippedArmorCharacterInfo("EquipCharacter");
    const idleInfo = getEquippedArmorCharacterInfo("IdleCharacter");
    const isIdle = !this.isMoving() && this.canMove();
    const actor = $gameParty.leader();

    // ■ 装備が無い場合：元画像へ戻す
    if (!equipInfo) {
      if (actor) {
        const actorData = actor.actor();
        if (this._characterName !== actorData.characterName ||
            this._characterIndex !== actorData.characterIndex) {
          this.setImage(actorData.characterName, actorData.characterIndex);
        }
      }
      this._idleStepAnime = false;
      this._stepAnime = false;
      return;
    }

    // ■ 移動中（通常状態）
    if (!isIdle) {

      // Idle解除
      if (this._idleStepAnime) {
        this._idleStepAnime = false;
      }

      // 常にEquipを適用（←ここが重要）
      if (this._characterName !== equipInfo.name ||
          this._characterIndex !== equipInfo.index) {
        this.setImage(equipInfo.name, equipInfo.index);
      }

      this._stepAnime = false;
      return;
    }

    // ■ 静止中（Idle）
    if (idleInfo) {

      // 初回のみ元画像を保存
      if (!this._idleStepAnime) {
        this._originalCharacterName = this._characterName;
        this._originalCharacterIndex = this._characterIndex;
      }

      // Idle画像を適用
      if (this._characterName !== idleInfo.name ||
          this._characterIndex !== idleInfo.index) {
        this.setImage(idleInfo.name, idleInfo.index);
      }

      this._idleStepAnime = true;
      this._stepAnime = true;
    } else {
      // Idle指定がない場合は足踏みのみ
      this._stepAnime = true;
    }
  };
})();