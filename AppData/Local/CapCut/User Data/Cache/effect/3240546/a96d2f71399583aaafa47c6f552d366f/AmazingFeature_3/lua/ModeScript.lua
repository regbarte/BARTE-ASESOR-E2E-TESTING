--@input float curTime = 0.0{"widget":"slider","min":0,"max":3.0}
local exports = exports or {}
local ModeScript = ModeScript or {}
ModeScript.__index = ModeScript
function ModeScript.new(construct, ...)
    local self = setmetatable({}, ModeScript)
    if construct and ModeScript.constructor then ModeScript.constructor(self, ...) end
    self.startTime = 0.0
    self.endTime = 3.0
    self.curTime = 0.0
    self.first = nil
    return self
end

function ModeScript:constructor()
end

-- function ModeScript:onUpdate(comp, detalTime)

-- end

function ModeScript:onStart(comp)
    -- self:ioWrite(comp.entity.scene.assetMgr.rootDir .. "lua/log.txt", "intensity: " .. tostring(5))
    self.Material = comp.entity.scene:findEntityBy("Untitled"):getComponent("MeshRenderer").material
    Amaz.LOGI("zyl", comp.entity.scene.assetMgr.rootDir)
end

function ModeScript:ioWrite(path, str, r)
    local mode = r or "w+b"
    local file = io.open(path, mode)
    if file then
      if file:write(str) == nil then return false end
      io.close(file)
      return true
    else
      return false
    end
end

function ModeScript:onEvent(comp, event)
    if event.type == Amaz.AppEventType.SetEffectIntensity then
        Amaz.LOGE("zyl args 0 ", tostring(event.args:get(0)))
        Amaz.LOGE("zyl args 1 ", tostring(event.args:get(1)))
        if "intensity" == event.args:get(0) then
            local intensity = event.args:get(1)
            self.Material:setFloat("uniAlpha",intensity)
        end
    end
end

exports.ModeScript = ModeScript
return exports