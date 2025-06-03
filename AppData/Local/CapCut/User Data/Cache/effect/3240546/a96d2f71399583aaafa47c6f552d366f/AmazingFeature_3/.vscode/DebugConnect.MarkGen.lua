
function script_path()
   local str = debug.getinfo(2, "S").source:sub(2)
   return str:match("(.*/)")
end


require("socket")

--local foloerPath = "/Users/bytedance/Downloads/b9b51f39fb5f0f4c8423157f408b388/AmazingFeature_3/.vscode/" --- 
foloerPath = script_path()
print("current dir: "..foloerPath)

package.path = package.path..";"..foloerPath.."?.lua"
luaPanda = require("LuaPanda")

print("before luaPanda start")
luaPanda.start("10.71.208.13", 7005)
print("after luaPanda start")

