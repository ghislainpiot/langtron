/**
 * Team (client)
 *
 * @param {Number} id
 * @param {Number} hue
 */
function Team(id, hue)
{
    BaseTeam.call(this, id, hue);
}

Team.prototype = Object.create(BaseTeam.prototype);
Team.prototype.constructor = Team;
