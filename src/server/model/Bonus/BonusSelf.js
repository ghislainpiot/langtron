/**
 * Self Bonus
 *
 * @param {Number} x
 * @param {Number} y
 */
function BonusSelf(x, y)
{
    Bonus.call(this, x, y);

    this.off = this.off.bind(this);
}

BonusSelf.prototype = Object.create(Bonus.prototype);
BonusSelf.prototype.constructor = BonusSelf;

/**
 * Affect self
 *
 * @type {String}
 */
BonusSelf.prototype.affect = 'self';

/**
 * Get target
 *
 * @param {Avatar} avatar
 * @param {Game} game
 *
 * @return {Object}
 */
BonusSelf.prototype.getTarget = function(avatar, game)
{
    if (game.teamMode && avatar.team !== null) {
        return game.avatars.filter(function () { return this.alive && this.team === avatar.team; }).items;
    }

    return avatar.alive ? avatar : null;
};

/**
 * Apply on
 */
BonusSelf.prototype.on = function()
{
    if (Array.isArray(this.target)) {
        for (var i = this.target.length - 1; i >= 0; i--) {
            this.target[i].bonusStack.add(this);
        }
    } else if (this.target) {
        this.target.bonusStack.add(this);
    }
};

/**
 * Apply off
 */
BonusSelf.prototype.off = function()
{
    if (Array.isArray(this.target)) {
        for (var i = this.target.length - 1; i >= 0; i--) {
            this.target[i].bonusStack.remove(this);
        }
    } else if (this.target) {
        this.target.bonusStack.remove(this);
    }
};
