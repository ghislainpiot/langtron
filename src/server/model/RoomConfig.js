/**
 * Room Configuration
 *
 * @param {Room} room
 */
function RoomConfig(room)
{
    BaseRoomConfig.call(this, room);
}

RoomConfig.prototype = Object.create(BaseRoomConfig.prototype);
RoomConfig.prototype.constructor = RoomConfig;

/**
 * Bonus types
 *
 * @type {Array}
 */
RoomConfig.prototype.bonusTypes = {
    BonusSelfSmall: BonusSelfSmall,
    BonusSelfSlow: BonusSelfSlow,
    BonusSelfFast: BonusSelfFast,
    BonusSelfMaster: BonusSelfMaster,
    BonusEnemySlow: BonusEnemySlow,
    BonusEnemyFast: BonusEnemyFast,
    BonusEnemyBig: BonusEnemyBig,
    BonusEnemyInverse: BonusEnemyInverse,
    BonusGameBorderless: BonusGameBorderless,
    BonusAllColor: BonusAllColor,
    BonusGameClear: BonusGameClear,
    BonusEnemyStraightAngle: BonusEnemyStraightAngle,
    BonusSelfInvincible: BonusSelfInvincible,
    BonusGameProbability: BonusGameProbability,
    BonusAllColorBlack: BonusAllColorBlack,
    BonusAllDashed: BonusAllDashed,
    BonusSelfExplode: BonusSelfExplode,
    BonusSelfYscaler: BonusSelfYscaler
};

/**
 * Set open
 *
 * @param {Boolean} open
 */
RoomConfig.prototype.setOpen = function(open)
{
    if (this.open !== open) {
        this.open     = open;
        this.password = this.open ? null : this.generatePassword();

        this.emit('room:config:open', {room: this.room, open: this.open});

        return true;
    }

    return false;
};

/**
 * Set team mode
 *
 * @param {Boolean} enabled
 *
 * @return {Boolean}
 */
RoomConfig.prototype.setTeamMode = function(enabled)
{
    var changed = this.teamMode !== (enabled ? true : false);

    if (changed) {
        BaseRoomConfig.prototype.setTeamMode.call(this, enabled);
        this.emit('room:config:team-mode', {room: this.room, teamMode: this.teamMode});

        return true;
    }

    return false;
};

/**
 * Get available bonuses
 *
 * @return {Array}
 */
RoomConfig.prototype.getBonuses = function()
{
    var bonuses = [];

    for (var bonus in this.bonuses) {
        if (this.bonuses[bonus]) {
            bonuses.push(this.bonusTypes[bonus]);
        }
    }

    return bonuses;
};
