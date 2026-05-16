/*:
 * @target MZ
 * @plugindesc 固定オーバーレイ
 * @author RPG Maker MZ Mentor
 *
 * @param imageName
 * @text 画像名
 * @type file
 * @dir img/pictures
 *
 * @param blendMode
 * @text ブレンドモード
 * @type select
 * @option 通常
 * @value 0
 * @option 加算
 * @value 1
 * @option 乗算
 * @value 2
 * @option スクリーン
 * @value 3
 * @default 3
 *
 * @param opacity
 * @text 不透明度
 * @type number
 * @min 0
 * @max 255
 * @default 120
 */

(() => {

    const pluginName = document.currentScript.src.match(/([^\/]+)\.js$/)[1];
    const params = PluginManager.parameters(pluginName);

    const IMAGE_NAME = params.imageName;
    const BLEND_MODE = Number(params.blendMode);
    const OPACITY = Number(params.opacity);

    const _Scene_Base_start = Scene_Base.prototype.start;
    Scene_Base.prototype.start = function() {
        _Scene_Base_start.apply(this, arguments);
        this.createCrtOverlay();
    };

    Scene_Base.prototype.createCrtOverlay = function() {
        if (!IMAGE_NAME) return;

        const sprite = new Sprite(ImageManager.loadPicture(IMAGE_NAME));
        sprite.blendMode = BLEND_MODE;
        sprite.opacity = OPACITY;
        sprite.x = 0;
        sprite.y = 0;

        // 常に最前面
        this.addChildAt(sprite, this.children.length);

        this._crtOverlaySprite = sprite;
    };

})();
