/**
 * Team
 *
 * @param {Number} id
 * @param {Number} hue
 */
function Team(id, hue)
{
    BaseTeam.call(this, id, hue);

    this.score = 0;
}

Team.prototype = Object.create(BaseTeam.prototype);
Team.prototype.constructor = Team;

/**
 * Add score
 *
 * @param {Number} points
 */
Team.prototype.addScore = function(points)
{
    this.score += points;
};

/**
 * Set score
 *
 * @param {Number} score
 */
Team.prototype.setScore = function(score)
{
    this.score = score;
};

/**
 * Serialize
 *
 * @return {Object}
 */
Team.prototype.serialize = function()
{
    var data = BaseTeam.prototype.serialize.call(this);

    data.score = this.score;

    return data;
};
