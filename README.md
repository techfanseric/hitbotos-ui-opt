# HitbotOS · 3D 场景程序编排

本版本把“看场景、选设备、编程序、调变量、看运行状态”收拢到同一个 3D 仿真工作区。用户不需要离开当前场景，就能围绕选中的机器人或末端设备组织函数、添加指令并修改参数。

## 浅色与深色主题

[颜色与组件规范](https://techfanseric.github.io/hitbotos-ui-opt/docs/design-elements.html) · [双主题配色表](#界面规范) · [颜色配置 JSON](docs/theme-colors.json)

下列六组展示动作编辑、Python 选区、动作流程、变量与机械臂属性、模型绑定和购物车的无边框控件。点击可查看原图。

| 浅色 | 深色 |
| :---: | :---: |
| [![浅色 · 积木编辑器全景](docs/assets/themes-v1.7.3/editor-light.png)](docs/assets/themes-v1.7.3/editor-light.png) | [![深色 · 积木编辑器全景](docs/assets/themes-v1.7.3/editor-dark.png)](docs/assets/themes-v1.7.3/editor-dark.png) |
| [![浅色 · Python 代码选区](docs/assets/themes-v1.7.3/python-light.png)](docs/assets/themes-v1.7.3/python-light.png) | [![深色 · Python 代码选区](docs/assets/themes-v1.7.3/python-dark.png)](docs/assets/themes-v1.7.3/python-dark.png) |
| [![浅色 · 动作流程与节点选中](docs/assets/themes-v1.7.3/flow-light.png)](docs/assets/themes-v1.7.3/flow-light.png) | [![深色 · 动作流程与节点选中](docs/assets/themes-v1.7.3/flow-dark.png)](docs/assets/themes-v1.7.3/flow-dark.png) |
| [![浅色 · 机械臂属性与关节控制](docs/assets/themes-v1.7.3/arms-light.png)](docs/assets/themes-v1.7.3/arms-light.png) | [![深色 · 机械臂属性与关节控制](docs/assets/themes-v1.7.3/arms-dark.png)](docs/assets/themes-v1.7.3/arms-dark.png) |
| [![浅色 · 拓扑模型绑定](docs/assets/themes-v1.7.3/binding-light.png)](docs/assets/themes-v1.7.3/binding-light.png) | [![深色 · 拓扑模型绑定](docs/assets/themes-v1.7.3/binding-dark.png)](docs/assets/themes-v1.7.3/binding-dark.png) |
| [![浅色 · 物料与价格明细](docs/assets/themes-v1.7.3/cart-light.png)](docs/assets/themes-v1.7.3/cart-light.png) | [![深色 · 物料与价格明细](docs/assets/themes-v1.7.3/cart-dark.png)](docs/assets/themes-v1.7.3/cart-dark.png) |

其余截图用于说明布局和功能位置，控件颜色以配色表和上方实图为准。

[动作编辑](#动作编辑) · [仿真工作区](#仿真工作区) · [场景编程](#场景编程) · [场景购物车](#场景购物车) · [界面规范](#界面规范)

在右上角账号菜单的「界面主题」中切换深浅模式。首次打开时跟随系统，浏览器会记住手动选择。切换主题时保留窗口布局、当前程序和场景状态。

### 动作编辑

| 浅色 | 深色 |
| :---: | :---: |
| [![浅色 · 程序栏与编辑工具](docs/assets/themes-v1.7.3/program-light.png)](docs/assets/themes-v1.7.3/program-light.png) | [![深色 · 程序栏与编辑工具](docs/assets/themes-v1.7.3/program-dark.png)](docs/assets/themes-v1.7.3/program-dark.png) |
| [![浅色 · 运行日志与状态栏](docs/assets/themes-v1.7.3/log-light.png)](docs/assets/themes-v1.7.3/log-light.png) | [![深色 · 运行日志与状态栏](docs/assets/themes-v1.7.3/log-dark.png)](docs/assets/themes-v1.7.3/log-dark.png) |
| [![浅色 · 切换当前程序](docs/assets/themes-v1.7.3/switch-light.png)](docs/assets/themes-v1.7.3/switch-light.png) | [![深色 · 切换当前程序](docs/assets/themes-v1.7.3/switch-dark.png)](docs/assets/themes-v1.7.3/switch-dark.png) |
| [![浅色 · 设备筛选与列表](docs/assets/themes-v1.7.3/action-devices-light.png)](docs/assets/themes-v1.7.3/action-devices-light.png) | [![深色 · 设备筛选与列表](docs/assets/themes-v1.7.3/action-devices-dark.png)](docs/assets/themes-v1.7.3/action-devices-dark.png) |
| [![浅色 · 变量列表末行与收起按钮](docs/assets/themes-v1.7.3/action-variables-light.png)](docs/assets/themes-v1.7.3/action-variables-light.png) | [![深色 · 变量列表末行与收起按钮](docs/assets/themes-v1.7.3/action-variables-dark.png)](docs/assets/themes-v1.7.3/action-variables-dark.png) |
| [![浅色 · 查看程序](docs/assets/themes-v1.7.3/code-light.png)](docs/assets/themes-v1.7.3/code-light.png) | [![深色 · 查看程序](docs/assets/themes-v1.7.3/code-dark.png)](docs/assets/themes-v1.7.3/code-dark.png) |

### 仿真工作区

| 浅色 | 深色 |
| :---: | :---: |
| [![浅色 · 三窗工作区与顶部导航](docs/assets/themes-v1.7.3/workspace-light.png)](docs/assets/themes-v1.7.3/workspace-light.png) | [![深色 · 三窗工作区与顶部导航](docs/assets/themes-v1.7.3/workspace-dark.png)](docs/assets/themes-v1.7.3/workspace-dark.png) |
| [![浅色 · 三窗布局中的仿真与动作分栏](docs/assets/themes-v1.7.3/split-light.png)](docs/assets/themes-v1.7.3/split-light.png) | [![深色 · 三窗布局中的仿真与动作分栏](docs/assets/themes-v1.7.3/split-dark.png)](docs/assets/themes-v1.7.3/split-dark.png) |
| [![浅色 · 切换方案](docs/assets/themes-v1.7.3/project-light.png)](docs/assets/themes-v1.7.3/project-light.png) | [![深色 · 切换方案](docs/assets/themes-v1.7.3/project-dark.png)](docs/assets/themes-v1.7.3/project-dark.png) |
| [![浅色 · 账号菜单与主题切换](docs/assets/themes-v1.7.3/account-light.png)](docs/assets/themes-v1.7.3/account-light.png) | [![深色 · 账号菜单与主题切换](docs/assets/themes-v1.7.3/account-dark.png)](docs/assets/themes-v1.7.3/account-dark.png) |
| [![浅色 · 执行工具栏与参数](docs/assets/themes-v1.7.3/execution-light.png)](docs/assets/themes-v1.7.3/execution-light.png) | [![深色 · 执行工具栏与参数](docs/assets/themes-v1.7.3/execution-dark.png)](docs/assets/themes-v1.7.3/execution-dark.png) |
| [![浅色 · 设备库与三维场景](docs/assets/themes-v1.7.3/devices-light.png)](docs/assets/themes-v1.7.3/devices-light.png) | [![深色 · 设备库与三维场景](docs/assets/themes-v1.7.3/devices-dark.png)](docs/assets/themes-v1.7.3/devices-dark.png) |
| [![浅色 · 设备详情](docs/assets/themes-v1.7.3/detail-light.png)](docs/assets/themes-v1.7.3/detail-light.png) | [![深色 · 设备详情](docs/assets/themes-v1.7.3/detail-dark.png)](docs/assets/themes-v1.7.3/detail-dark.png) |

### 场景编程

| 浅色 | 深色 |
| :---: | :---: |
| [![浅色 · 场景树与属性控件](docs/assets/themes-v1.7.3/structure-light.png)](docs/assets/themes-v1.7.3/structure-light.png) | [![深色 · 场景树与属性控件](docs/assets/themes-v1.7.3/structure-dark.png)](docs/assets/themes-v1.7.3/structure-dark.png) |
| [![浅色 · 全局变量](docs/assets/themes-v1.7.3/variables-light.png)](docs/assets/themes-v1.7.3/variables-light.png) | [![深色 · 全局变量](docs/assets/themes-v1.7.3/variables-dark.png)](docs/assets/themes-v1.7.3/variables-dark.png) |
| [![浅色 · 新建变量](docs/assets/themes-v1.7.3/new-variable-light.png)](docs/assets/themes-v1.7.3/new-variable-light.png) | [![深色 · 新建变量](docs/assets/themes-v1.7.3/new-variable-dark.png)](docs/assets/themes-v1.7.3/new-variable-dark.png) |
| [![浅色 · 关节运动参数](docs/assets/themes-v1.7.3/inspector-light.png)](docs/assets/themes-v1.7.3/inspector-light.png) | [![深色 · 关节运动参数](docs/assets/themes-v1.7.3/inspector-dark.png)](docs/assets/themes-v1.7.3/inspector-dark.png) |
| [![浅色 · 添加指令](docs/assets/themes-v1.7.3/commands-light.png)](docs/assets/themes-v1.7.3/commands-light.png) | [![深色 · 添加指令](docs/assets/themes-v1.7.3/commands-dark.png)](docs/assets/themes-v1.7.3/commands-dark.png) |
| [![浅色 · 新建函数](docs/assets/themes-v1.7.3/new-function-light.png)](docs/assets/themes-v1.7.3/new-function-light.png) | [![深色 · 新建函数](docs/assets/themes-v1.7.3/new-function-dark.png)](docs/assets/themes-v1.7.3/new-function-dark.png) |

### 场景购物车

| 浅色 | 深色 |
| :---: | :---: |
| [![浅色 · 窄屏全选与结算栏](docs/assets/themes-v1.7.3/mobile-light.png)](docs/assets/themes-v1.7.3/mobile-light.png) | [![深色 · 窄屏全选与结算栏](docs/assets/themes-v1.7.3/mobile-dark.png)](docs/assets/themes-v1.7.3/mobile-dark.png) |

### 界面规范

[在线查看色板和组件状态](https://techfanseric.github.io/hitbotos-ui-opt/docs/design-elements.html#colors) · [下载两套颜色配置（JSON）](docs/theme-colors.json)。所有色值均为不透明 sRGB HEX，直接按状态取色，不叠加透明度。

| 类别 | 状态 | 浅色 | 深色 |
| --- | --- | --- | --- |
| 控件背景 | 常显 | `#E6EBF0` | `#414141` |
| 控件背景 | 高亮 | `#D4DCE5` | `#535353` |
| 控件背景 | 选中 | `#F6CDD0` | `#71363B` |
| 控件背景 | 禁用 | `#F0F2F4` | `#353535` |
| 控件文本与图标 | 常显 | `#1F2329` | `#E4E4E4` |
| 控件文本与图标 | 高亮 | `#15181D` | `#FFFFFF` |
| 控件文本与图标 | 选中 | `#83151D` | `#FFEDEF` |
| 控件文本与图标 | 禁用 | `#626B78` | `#A5A5A5` |
| 面板 | 标题栏 | `#E0E5EB` | `#272727` |
| 面板 | 背景 | `#FFFFFF` | `#303030` |
| 面板 | 二级背景 | `#F5F7F9` | `#383838` |
| 重点色 | 常显 | `#BD1C22` | `#BD1C22` |
| 重点色 | 高亮 | `#A5161B` | `#D22A30` |
| 重点色 | 选中 | `#89151C` | `#9E181E` |
| 重点色 | 禁用 | `#776166` | `#755E62` |

- **控件**　背景和文本按同一主题、同一状态配对。悬停使用中性高亮，标签、列表、树节点和工具按钮选中后使用红色系底色与选中文字。已选项悬停时保留选中色，禁用优先。图标工具默认透明。
- **重点色**　主操作、勾选标记使用实色填充，文字和勾号用 `#FFFFFF`。主按钮按下时使用选中档。状态识别不依赖描边、外发光或阴影。
- **面板**　标题栏比主背景深一档，二级背景区分分组。工作区底板为浅色 `#C6CCD3`、深色 `#242424`。网页保留键盘焦点提示。
- **颜色与状态**　主操作沿用品牌红。坐标轴、程序状态和积木类别保留各自含义，蓝色不作为通用选中色。面板、菜单、提示和嵌入编辑器的文字与底色同步切换。
- **可读性**　普通文字对比度目标为 4.5∶1，必要图标和控件边界为 3∶1。按实际叠加后的底色判断，禁用控件采用独立文字色，避免整组降低透明度。
- **层级**　桌面主导航高 42 px，项目名 14 px，功能图标 18 px，统一线宽与端点。窗口标题栏高 28 px，标题 12 px。工作区底板与场景画布独立设色，窗口之间保留 2 px 间隔。
- **边界**　每个窗口或浮动工具栏只由一层外壳绘制圆角和阴影。定位容器和内部控件组保持透明，滚动内容在外壳内裁切。
- **间距**　宿主和动作编辑器共用 `css/spacing.css`。面板列表四边留 8 px，紧凑菜单和窄版动作侧栏四边留 4 px。以选中背景到容器内缘的距离为准，固定宽度的滚动条计入右侧留白。标题和搜索框沿列表外缘对齐。
- **列表与控件**　列表外沿由容器统一设置，首尾行不叠加外边距。紧邻行间隔 4 px，卡片间隔 8 px，独立表单组间隔 12 px。树形缩进、展开箭头和浮动按钮保留各自的操作空间。
- **动作编辑**　程序标题与编辑工具栏同高 36 px，使用二级背景，与窗口标题栏分层。积木首次加载、切换程序和复位时距画布上缘和左缘各 8 px。侧栏与画布共用一条分界线，收起的日志栏高 40 px，标签高 24 px。常规标签使用 12 px 文字、14 px 图标和 8 px 左右内距，窄栏分别为 11、13 和 6 px。选中、悬停和键盘焦点分别标识，输入提示和下拉箭头跟随主题。
- **浮层与窄窗口**　默认浮层与工具栏顶端对齐，水平间隔 8 px。设备库与变量优先留在仿真窗口内，绑定与购物车可在空间受限时切换到左侧。窄栏的程序选择与执行操作分行，长表格在弹窗内滚动。

## v1.6.0 · 场景程序与全局变量

### 从场景对象进入程序

程序面板放在右侧边栏，与“结构”和“属性”使用同一套对象上下文：在场景中选中机器人、夹爪或其他可编程设备后，右侧标题会同步显示当前对象，程序内容也始终对应这个对象。

这样的布局让“选中对象 → 看属性 → 编程序”成为连续动作，也避免再出现一块与对象选择脱节的独立浮窗。右侧边栏可以从左边缘拖动调整宽度，较长的函数名、变量名和参数值也能完整查看。

[![选中场景设备后在右侧查看程序](docs/assets/program-v1.6.0/00-object-context-program.png)](docs/assets/program-v1.6.0/00-object-context-program.png)

### 全局变量在左，设备程序在右

全局变量属于整个仿真场景，不属于某一个被选中的设备，因此入口放在 3D 场景左侧。程序则属于当前对象，放在右侧对象边栏。两块面板可以同时打开，用户一边配置某台设备的程序，一边核对跨设备共享的变量状态。

[![全局变量与程序面板同时打开](docs/assets/program-v1.6.0/01-variables-and-program-layout.png)](docs/assets/program-v1.6.0/01-variables-and-program-layout.png)

## 全局变量

### 两类变量，各自承担不同职责

| 变量类别 | 适用场景 | 可以调整的内容 | 保护规则 |
| --- | --- | --- | --- |
| 系统变量 | 传感器结果、机器人就绪状态、夹爪状态、计数、速度和运行模式 | 仿真时可临时修改当前值，用来验证等待条件和协同逻辑 | 名称、类型和来源由设备决定，不允许改名或删除 |
| 用户变量 | 工艺步骤标记、托盘序号、跨设备协同信号 | 名称、类型、当前值均可编辑 | 被指令引用时不能直接删除，先处理引用关系 |

每一条系统变量都带有来源说明入口。来源信息平时收起，避免列表过宽；需要核对时再查看它由哪个传感器、机器人或 IO 映射生成。

### 支持四种变量类型

- `Bool`：开关、到位、完成等二值状态。
- `Int`：数量、序号、循环计数等整数。
- `Double`：速度、距离、工艺参数等小数。
- `String`：模式名称、批次标识等文本。

新建变量时，名称、类型和初始值在同一处完成；切换类型后，值输入方式会同步变化，减少格式错误。

[![新建变量并选择类型与初始值](docs/assets/program-v1.6.0/02-variable-create-types.png)](docs/assets/program-v1.6.0/02-variable-create-types.png)

### 用户变量可以随时维护

用户变量的更多操作默认收在行尾菜单中，保持列表紧凑。进入编辑后可以同时修改名称、类型和值；取消和保存都留在当前行，不打断场景工作。

[![行内编辑用户变量](docs/assets/program-v1.6.0/03-variable-edit.png)](docs/assets/program-v1.6.0/03-variable-edit.png)

## 程序面板

### 用函数组织一台设备的动作

每个函数是一段可复用的动作。函数采用手风琴结构，一次只展开当前正在处理的函数，标题右侧直接显示指令数量；其他函数保持折叠，便于在有限的右侧空间中快速切换。

属性编辑区嵌在所选指令所属函数的底部，而不是脱离函数另开窗口。用户始终能看见“这条属性属于哪一个函数、哪一条指令”。属性区底边可以拖动调整高度，右侧边栏本身也可以调整宽度。

### 新建函数

“新建函数”始终位于函数列表末尾。点击后直接在原位置输入名称，创建成功后自动展开新函数，并用空状态提示从“添加指令”开始。空名称和重名会就近说明原因。

[![在函数列表末尾新建函数](docs/assets/program-v1.6.0/04-function-create.png)](docs/assets/program-v1.6.0/04-function-create.png)

### 修改函数名称

函数标题旁的编辑入口在需要时出现。重命名采用行内编辑：按 Enter 或移开焦点保存，按 Esc 取消，不需要跳转页面。

[![行内修改函数名称](docs/assets/program-v1.6.0/05-function-rename.png)](docs/assets/program-v1.6.0/05-function-rename.png)

## 指令编排

### 从当前函数末尾添加指令

每个函数自己的“添加指令”位于该函数最后一条指令之后。菜单标题会明确显示目标函数，新指令添加后自动成为当前选中项，并立即展开对应属性。

[![添加指令菜单与七类指令](docs/assets/program-v1.6.0/06-instruction-types-menu.png)](docs/assets/program-v1.6.0/06-instruction-types-menu.png)

本版提供七类指令：

| 指令 | 用途 | 主要属性 |
| --- | --- | --- |
| MoveJ · 关节运动 | 以关节运动方式到达目标点 | 目标点、速度、加速度、平滑度 |
| MoveL · 直线运动 | 以笛卡尔直线方式到达目标点 | 目标点、速度、加速度、平滑度 |
| Set IO · 设置 IO 状态 | 改变夹爪、传送带或气缸节点状态 | 设备、节点、参数类型、参数值 |
| Wait · 等待条件 | 等待固定时间或等待全局变量满足条件 | 等待类型、最长等待、变量、判断条件、期望值 |
| Set · 设置变量 | 写入用户变量，向其他设备发出协同信号 | 目标变量、写入值 |
| Loop · 循环 | 描述一组动作的重复次数 | 循环次数 |
| Call · 调用函数 | 复用另一个已定义函数 | 目标函数 |

### 调整、编辑和删除指令

- 拖动指令行末尾的把手可以调整同一函数内的执行顺序，插入线会提示落点。
- 点击指令后，在所属函数底部编辑它的属性；修改后列表状态和保存提示同步更新。
- 删除入口只在当前操作行出现，减少误触。
- 删除后提供短时“撤销”，可以原位恢复刚才的指令和顺序。

[![删除指令后提供撤销](docs/assets/program-v1.6.0/11-delete-undo.png)](docs/assets/program-v1.6.0/11-delete-undo.png)

## 指令属性设计

### 机器人运动

MoveJ 与 MoveL 共用稳定的参数顺序：先选择目标点，再设置速度、加速度和平滑度。“运动到此”只移动仿真模型，用来确认目标位置，不会启动整段程序。

[![机器人运动指令属性](docs/assets/program-v1.6.0/07-motion-properties.png)](docs/assets/program-v1.6.0/07-motion-properties.png)

### 设置 IO 状态

IO 属性延续设备现场的阅读顺序：设备选择、节点选择、参数类型、参数值。设备名称前的状态点用于快速确认在线状态，说明文字则明确这条指令执行时会写入哪个节点。

[![设置 IO 状态指令属性](docs/assets/program-v1.6.0/08-io-properties.png)](docs/assets/program-v1.6.0/08-io-properties.png)

### 等待全局变量

等待指令既可以使用固定时间，也可以监听全局变量。选择变量后，判断条件和期望值会跟随变量类型变化；数值变量可使用大于、小于等条件，Bool 变量保持简单的真假判断。

[![等待全局变量满足条件](docs/assets/program-v1.6.0/09-wait-variable-condition.png)](docs/assets/program-v1.6.0/09-wait-variable-condition.png)

### 设置用户变量

“设置变量”只允许写入用户变量，避免程序覆盖由设备产生的系统状态。它与另一台设备的“等待条件”配合，可以表达“夹取完成后启动传送带”之类的跨设备协同。

[![设置用户变量并触发设备协同](docs/assets/program-v1.6.0/10-set-variable-instruction.png)](docs/assets/program-v1.6.0/10-set-variable-instruction.png)

### 循环

循环指令设置重复次数，缩进的后续指令表示循环范围。首版先验证一级循环的层级表达和属性密度。

[![循环指令属性](docs/assets/program-v1.6.0/13-loop-properties.png)](docs/assets/program-v1.6.0/13-loop-properties.png)

### 调用函数

调用指令从其他已定义函数中选择目标函数，避免当前函数调用自己。它用于把“回零”“取料”“放置”等通用动作复用到主流程。

[![调用函数指令属性](docs/assets/program-v1.6.0/14-call-function-properties.png)](docs/assets/program-v1.6.0/14-call-function-properties.png)

## 运行与状态反馈

程序面板底部保留停止和运行两个持续可见的动作。运行后：

- 面板标题显示未运行、运行中、等待中或已暂停。
- 当前指令在列表中高亮，并显示“执行中”或“等待”。
- 已完成指令保留完成状态，便于回看执行进度。
- 运行按钮切换为暂停，暂停后可以继续；停止后保留当前仿真位置。
- 运行结束时按本次实际指令数量反馈结果。

[![程序运行时的当前指令与控制状态](docs/assets/program-v1.6.0/12-run-state.png)](docs/assets/program-v1.6.0/12-run-state.png)

## 首版验证边界

当前版本重点验证场景对象上下文、函数与指令的信息组织、属性编辑、全局变量协同和逐条运行反馈。循环范围与调用函数已经具备清晰的配置方式；真实运行时对循环次数的展开、进入被调用函数并返回主流程，仍是下一阶段需要接入的执行能力。

## 既有场景能力

- 3D 场景设备浏览、拖入、选择与属性查看。
- 多窗口布局以及全屏 3D 仿真。
- 设备库、绑定、购物车与商城结算衔接。
- 动作编辑、运行日志与错误日志。
- 机械臂属性、空间坐标与手柄控制浮动面板。

## 版本历史

### v1.6.0 · 场景程序与全局变量（2026-08-22）

- 围绕场景中的机器人和末端设备组织专属程序。
- 支持函数新建、重命名、折叠以及指令数量查看。
- 支持七类指令的添加、排序、属性编辑、删除与撤销。
- 新增场景级全局变量，区分系统变量和用户变量。
- 增加逐条运行、等待、暂停、停止和完成状态反馈。

### v1.5.0 · 3D 场景购物车交互重构（2026-08-02）

- 购物车入口回归 3D 场景，设备库专注模型浏览与拖入。
- 按场景实例、型号和参数分别同步物料与价格。
- 区分标准件、定制件、加工件和参考模型的采购规则。
- 完善完整参数、结算选择门槛和商城数据交接。
- 商品较多时自适应可用高度，并保持汇总与结算区可见。

### v1.4.1 · OS 购物车与商城结算衔接（2026-06-25）

- 增加方案设备同步与购物车物料管理。
- 支持同步前清单确认以及使用中物料的移除提醒。
- 将项目、设备和参数信息交给商城继续结算。

### v1.4.0 · 3D 仿真体验与界面升级（2026-05-25）

- 增强场景展示、视角操作和对象定位体验。
- 增加机械臂操作面板与夹爪范围调整。
- 集中常用编辑和执行工具，提升画布利用率。
- 统一浮动面板、按钮和弹层的视觉与交互节奏。

### v1.3.1 · 绑定方案选择流程（2026-05-09）

- 绑定前先明确当前方案，再展示拓扑模型和绑定内容。
- 切换已有绑定的方案时提供二次确认。
- 加强空状态、选择门槛和切换结果反馈。

### v1.3.0 · 动作编辑器（2026-04-28）

- 支持 Blockly 与 Flow 两种程序组织方式。
- 支持真机、仿真和孪生同步等运行目标。
- 增加机械臂属性、空间坐标和手柄控制面板。
- 完善电气拓扑绑定与 3D 拾取流程。
- 设备库支持悬停查看参数详情。

### v1.2.1 · 界面调整（2026-03-07）

- 将录屏入口移到 3D 视口工具栏。
- 精简左侧主工具栏，让场景入口更加集中。

### v1.2.0 · 设备库面板（2026-03-07）

- 增加可拖动、可关闭的设备库面板。
- 支持设备分类、搜索、选中与参数查看。
- 支持将设备卡片拖入 3D 场景。
- 面板根据画布空间自动定位和调整高度。

### v1.1.0 · 工具栏响应式升级（2026-03-07）

- 宽画布下常驻显示完整的 3D 编辑工具栏。
- 窄画布下收起次要工具，通过“工具”入口按需展开。
- 窗口布局和尺寸变化时自动切换合适的工具栏形态。

### v1.0.0 · 初始版本

- 建立电气拓扑、3D 仿真和动作编辑多窗口工作区。
- 支持预设布局、窗口切换、全屏与最小化。
- 提供 3D 仿真基础工具栏、场景管理和状态栏。
