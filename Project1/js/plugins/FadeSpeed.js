/*:
 * @target MZ
 * @plugindesc フェードイン・フェードアウトの速度を調整します。
 * @author あなた
 *
 * @param Fade Speed
 * @type number
 * @min 1
 * @desc フェードにかけるフレーム数。デフォルトは24。
 * @default 12
 */

(() => {
    const parameters = PluginManager.parameters(document.currentScript.src.match(/([^\/]+)\.js$/)[1]);
    const fadeSpeed = Number(parameters["Fade Speed"] || 12);

    Scene_Base.prototype.fadeSpeed = function() {
        return fadeSpeed;
    };
})();