/*:
 * @target MZ
 * @plugindesc マップを左側だけ表示し、右側を立ち絵領域にする
 * @author ChatGPT
 *
 * @param pictureAreaWidth
 * @text 立ち絵領域幅
 * @type number
 * @default 480
 *
 * @help
 * 右側を立ち絵専用領域として使用します。
 *
 * ■マップメモ欄
 * <StandBackground:ファイル名>
 *
 * 例:
 * <StandBackground:NightTown>
 *
 * → img/pictures/NightTown.png を表示
 */

(() => {
    'use strict';

    const pluginName =
        document.currentScript.src.match(/^.*\/(.*).js$/)[1];

    const params =
        PluginManager.parameters(pluginName);

    const pictureAreaWidth =
        Number(params.pictureAreaWidth || 480);

    //-----------------------------------------------------------------------------
    // マップ表示幅
    //-----------------------------------------------------------------------------

    function mapViewWidth() {
        return Graphics.width - pictureAreaWidth;
    }

    //-----------------------------------------------------------------------------
    // Spriteset_Map
    //-----------------------------------------------------------------------------

    const _Spriteset_Map_createLowerLayer =
        Spriteset_Map.prototype.createLowerLayer;

    Spriteset_Map.prototype.createLowerLayer = function() {
        _Spriteset_Map_createLowerLayer.call(this);
        this.createMapViewMask();
    };

    Spriteset_Map.prototype.createMapViewMask = function() {

        const mask = new PIXI.Graphics();

        mask.beginFill(0xffffff);

        mask.drawRect(
            0,
            0,
            mapViewWidth(),
            Graphics.height
        );

        mask.endFill();

        this.addChild(mask);

        this._baseSprite.mask = mask;
    };

    //-----------------------------------------------------------------------------
    // Game_Map
    //-----------------------------------------------------------------------------

    Game_Map.prototype.screenTileX = function() {
        return mapViewWidth() / this.tileWidth();
    };

    //-----------------------------------------------------------------------------
    // Scene_Map
    // 立ち絵背景
    //-----------------------------------------------------------------------------

    const _Scene_Map_createDisplayObjects =
        Scene_Map.prototype.createDisplayObjects;

    Scene_Map.prototype.createDisplayObjects = function() {
        _Scene_Map_createDisplayObjects.call(this);
        this.createStandBackground();
    };

    Scene_Map.prototype.createStandBackground = function() {

        const bgName =
            $dataMap.meta.StandBackground;

        if (!bgName) {
            return;
        }

        const sprite = new Sprite(
            ImageManager.loadPicture(bgName)
        );

        sprite.x = mapViewWidth();
        sprite.y = 0;

        this.addChild(sprite);

        this._standBackgroundSprite = sprite;
    };

})();