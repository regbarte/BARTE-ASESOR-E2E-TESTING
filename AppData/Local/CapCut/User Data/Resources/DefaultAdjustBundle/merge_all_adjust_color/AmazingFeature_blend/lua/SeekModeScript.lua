local exports = exports or {}
local SeekModeScript = SeekModeScript or {}
SeekModeScript.__index = SeekModeScript
function SeekModeScript.new(construct, ...)
    local self = setmetatable({}, SeekModeScript)
    if construct and SeekModeScript.constructor then
        SeekModeScript.constructor(self, ...)
    end
    self.preview_effect_id = nil
    return self
end

function SeekModeScript:constructor()
end

function SeekModeScript:onUpdate(comp, detalTime)
    if self.preview_effect_id ~= nil then
        self.previewMask = Amaz.BuiltinObject.getUserTexture(self.preview_effect_id)
        self.material:setTex("u_previewMask", self.previewMask)
    end
end

function SeekModeScript:onStart(comp)
    self.material = comp.entity:searchEntity("blend"):getComponent("MeshRenderer").material

    if self.preview_effect_id ~= nil then
        self.previewMask = Amaz.BuiltinObject.getUserTexture(self.preview_effect_id)
        self.material:setTex("u_previewMask", self.previewMask)
    end
end

function SeekModeScript:seekToTime(comp, time)
end

function SeekModeScript:onEvent(sys, event)
    if event.type == Amaz.AppEventType.SetEffectIntensity then
        -- tint
        if event.args:get(0) == "preview_effect_id" then
            self.preview_effect_id = event.args:get(1)
        end
    end
end

exports.SeekModeScript = SeekModeScript
return exports