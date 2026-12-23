/**
 * SDZGTA V2.0 手机/平板 三角洲×PUBG Mobile 级人体工学多点触控操作系统
 * - 左半屏动态拇指摇杆（推满外圈自动疾跑）
 * - 右半屏多指 PointerId 隔离划屏自由瞄准
 * - 干员技能 X / 武器检视 I / 梦核干员 O / 步战 & 陆水空天载具双形态自适应触控簇
 */
export class MobileTouchHUD {
  constructor(rootEl, handlers = {}) {
    this.root = rootEl;
    this.handlers = handlers;
    this.joy = { x: 0, y: 0, sprint: false };
    this.firing = false;
    this.vehicleBtns = { forward: 0, backward: 0, left: 0, right: 0, up: 0, down: 0, boost: 0 };

    this._joyPid = null;
    this._lookPid = null;
    this._lookLast = { x: 0, y: 0 };
    this.enabled = false;
    this.vehicleDomain = null;

    this._buildDOM();
    this._bindEvents();
  }

  _buildDOM() {
    this.root.innerHTML = `
      <div class="touch-look-zone" id="touchLookZone"></div>
      <div class="touch-stick-base" id="touchStickBase">
        <div class="touch-stick-ring"></div>
        <div class="touch-stick-nub" id="touchStickNub"></div>
      </div>

      <!-- 左上三指辅助开火键 + 探头 -->
      <div class="touch-left-actions" id="touchCombatLeft">
        <button type="button" class="tbtn tbtn-fire-mini" data-hold="fire">开火</button>
        <div class="touch-lean-row">
          <button type="button" class="tbtn tbtn-sm" data-tap="leanLeft">Q左探</button>
          <button type="button" class="tbtn tbtn-sm" data-tap="leanRight">E右探</button>
        </div>
      </div>

      <!-- 右下步战核心战术动作簇（含三角洲干员技能 X / 补甲插板 / 投掷！） -->
      <div class="touch-right-actions" id="touchCombatRight">
        <button type="button" class="tbtn tbtn-skill" data-tap="skill">技能X</button>
        <button type="button" class="tbtn tbtn-ads" data-tap="ads">开镜</button>
        <button type="button" class="tbtn tbtn-jump" data-tap="jump">跳</button>
        <button type="button" class="tbtn tbtn-crouch" data-tap="crouch">蹲/滑</button>
        <button type="button" class="tbtn tbtn-reload" data-tap="reload">换弹</button>
        <button type="button" class="tbtn tbtn-grenade" data-tap="grenade">投雷</button>
        <button type="button" class="tbtn tbtn-plate" data-tap="plate">打甲</button>
        <button type="button" class="tbtn tbtn-heal" data-tap="heal">修复</button>
        <button type="button" class="tbtn tbtn-fire" data-hold="fire">射击</button>
      </div>

      <!-- 载具专属触控面板（驾驶/飞行/太空时自动替换步战按钮） -->
      <div class="touch-veh-left" id="touchVehLeft" hidden>
        <button type="button" class="tbtn tbtn-veh tbtn-vlight" id="touchVehLight" data-tap="toggleLights">车灯 L</button>
        <button type="button" class="tbtn tbtn-veh" data-vhold="left">◀ 左转</button>
        <button type="button" class="tbtn tbtn-veh" data-vhold="right">右转 ▶</button>
      </div>
      <div class="touch-veh-right" id="touchVehRight" hidden>
        <button type="button" class="tbtn tbtn-veh tbtn-accent" data-vhold="forward">加速 ▲</button>
        <button type="button" class="tbtn tbtn-veh" data-vhold="backward">倒车 ▼</button>
        <button type="button" class="tbtn tbtn-veh tbtn-air" id="touchVehUp" data-vhold="up">拉升 ↑</button>
        <button type="button" class="tbtn tbtn-veh tbtn-air" id="touchVehDown" data-vhold="down">下降 ↓</button>
        <button type="button" class="tbtn tbtn-veh tbtn-repair" id="touchVehRepair" data-tap="repairVehicle">纳米修复 R</button>
        <button type="button" class="tbtn tbtn-veh tbtn-boost" data-vhold="boost">氮气/推力</button>
      </div>

      <!-- V5.4 动态高危战术浮标（反投活雷 / 弹片温雷，闲置严格隐藏） -->
      <div class="touch-alert-bar">
        <button type="button" class="tbtn tbtn-throwback" id="touchThrowbackBtn" data-tap="throwback" hidden>⚠ 反投活雷</button>
        <button type="button" class="tbtn tbtn-cook" id="touchCookBtn" data-tap="cookGrenade" hidden>弹片温雷 R</button>
      </div>

      <!-- 上下车 / 自动火 / 武备换座 / 一键召车 / 流程图 / 无线电 悬浮快捷条（统一 1P 第一视角 · CS 键位） -->
      <div class="touch-context-bar">
        <button type="button" class="tbtn tbtn-ctx" id="touchInteractBtn" data-tap="interact">交互 E</button>
        <button type="button" class="tbtn tbtn-ctx active" id="touchAutoFireBtn" data-tap="toggleAutoFire">自动火:开</button>
        <button type="button" class="tbtn tbtn-ctx" id="touchSeatOrSubBtn" data-tap="cycleSub">武备/切刀</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="quickRide">召车 P</button>
        <button type="button" class="tbtn tbtn-ctx" id="touchRallyBtn" data-tap="quickRally">集结</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="autopilot">AI代驾</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="guide">流程图</button>
        <button type="button" class="tbtn tbtn-ctx" data-tap="voiceWheel">无线电 Z</button>
      </div>
    `;

    this.stickBase = this.root.querySelector('#touchStickBase');
    this.stickNub = this.root.querySelector('#touchStickNub');
    this.lookZone = this.root.querySelector('#touchLookZone');
    this.combatLeft = this.root.querySelector('#touchCombatLeft');
    this.combatRight = this.root.querySelector('#touchCombatRight');
    this.vehLeft = this.root.querySelector('#touchVehLeft');
    this.vehRight = this.root.querySelector('#touchVehRight');
    this.vehUp = this.root.querySelector('#touchVehUp');
    this.vehDown = this.root.querySelector('#touchVehDown');
    this.interactBtn = this.root.querySelector('#touchInteractBtn');
    this.autoFireBtn = this.root.querySelector('#touchAutoFireBtn');
    this.seatOrSubBtn = this.root.querySelector('#touchSeatOrSubBtn');
    this.throwbackBtn = this.root.querySelector('#touchThrowbackBtn');
    this.cookBtn = this.root.querySelector('#touchCookBtn');
    this.vehRepairBtn = this.root.querySelector('#touchVehRepair');
    this.vehLightBtn = this.root.querySelector('#touchVehLight');
    this.jumpBtn = this.root.querySelector('.tbtn-jump');
    this._cache = { tbKey: '', cookKey: '', repKey: '', exitLbl: '', lightKey: '', vaultKey: '' };
  }

  setVaultPrompt(canVault, isMantle = false) {
    if (!this.jumpBtn) return;
    const key = `${canVault ? 1 : 0}:${isMantle ? 1 : 0}`;
    if (this._cache.vaultKey === key) return;
    this._cache.vaultKey = key;
    this.jumpBtn.textContent = canVault ? (isMantle ? '攀爬' : '翻越') : '跳';
    this.jumpBtn.classList.toggle('active', Boolean(canVault));
  }

  setVehicleLightState(on, isAir = false) {
    if (!this.vehLightBtn) return;
    const key = `${on ? 1 : 0}:${isAir ? 1 : 0}`;
    if (this._cache.lightKey === key) return;
    this._cache.lightKey = key;
    this.vehLightBtn.textContent = isAir ? (on ? '探照:开 L' : '探照 L') : (on ? '车灯:开 L' : '车灯 L');
    this.vehLightBtn.classList.toggle('active', Boolean(on));
  }

  setExitLabel(text) {
    if (!this.interactBtn || !text) return;
    if (this._cache.exitLbl === text) return;
    this._cache.exitLbl = text;
    this.interactBtn.textContent = text;
  }

  setThrowbackPrompt(visible, fuseSec = 0) {
    if (!this.throwbackBtn) return;
    const key = visible ? `1:${fuseSec.toFixed(1)}` : '0';
    if (this._cache.tbKey === key) return;
    this._cache.tbKey = key;
    this.throwbackBtn.hidden = !visible;
    if (visible) this.throwbackBtn.textContent = `⚠ 反投活雷 (${fuseSec.toFixed(1)}s)`;
  }

  setCookPrompt(visible, liveFuse = 0) {
    if (!this.cookBtn) return;
    const key = visible ? `1:${liveFuse > 0 ? liveFuse.toFixed(1) : 'r'}` : '0';
    if (this._cache.cookKey === key) return;
    this._cache.cookKey = key;
    this.cookBtn.hidden = !visible;
    if (visible) {
      this.cookBtn.textContent = liveFuse > 0 ? `引信 ${liveFuse.toFixed(1)}s` : '弹片温雷 R';
      this.cookBtn.classList.toggle('active', liveFuse > 0);
    }
  }

  setVehicleRepairState(damaged, cdSec = 0) {
    if (!this.vehRepairBtn) return;
    const cdInt = cdSec > 0 ? Math.ceil(cdSec) : 0;
    const key = `${damaged ? 1 : 0}:${cdInt}`;
    if (this._cache.repKey === key) return;
    this._cache.repKey = key;
    this.vehRepairBtn.textContent = cdInt > 0 ? `充能 ${cdInt}s` : damaged ? '修复 R · 损毁!' : '纳米修复 R';
    this.vehRepairBtn.classList.toggle('active', Boolean(damaged && cdInt <= 0));
  }

  setAutoFireLabel(on) {
    if (!this.autoFireBtn) return;
    this.autoFireBtn.textContent = on ? '自动火:开' : '自动火:关';
    this.autoFireBtn.classList.toggle('active', !!on);
  }

  setEnabled(flag) {
    this.enabled = !!flag;
    this.root.hidden = !this.enabled;
    document.body.classList.toggle('touch-mode', this.enabled);
  }

  setVehicleDomain(domain, seatIdx = 0) {
    this.vehicleDomain = domain;
    const inVeh = !!domain;
    const isDriver = inVeh && seatIdx === 0;
    this.stickBase.hidden = inVeh;
    this.combatLeft.hidden = isDriver;
    this.combatRight.hidden = isDriver;
    this.vehLeft.hidden = !isDriver;
    this.vehRight.hidden = !isDriver;
    const isAirOrSpace = isDriver && (domain === 'air' || domain === 'space');
    this.vehUp.hidden = !isAirOrSpace;
    this.vehDown.hidden = !isAirOrSpace;
    this.interactBtn.textContent = inVeh
      ? (domain === 'space' ? '跳伞 E' : '离车 E')
      : '交互 E';
    this._cache.exitLbl = this.interactBtn.textContent;
    if (this.seatOrSubBtn) {
      this.seatOrSubBtn.textContent = inVeh ? '换座 C' : '武备/切刀';
      this.seatOrSubBtn.dataset.tap = inVeh ? 'switchSeat' : 'cycleSub';
    }
    if (!isDriver) {
      for (const k of Object.keys(this.vehicleBtns)) this.vehicleBtns[k] = 0;
    }
  }

  _bindEvents() {
    const moveStick = (e) => {
      const r = this.stickBase.getBoundingClientRect();
      const maxR = r.width * 0.36;
      const dx = (e.clientX - (r.left + r.width / 2)) / maxR;
      const dy = (e.clientY - (r.top + r.height / 2)) / maxR;
      const len = Math.hypot(dx, dy);
      const clamped = len > 1 ? 1 / len : 1;
      this.joy.x = dx * clamped;
      this.joy.y = dy * clamped;
      this.joy.sprint = len > 0.88 && this.joy.y < -0.35;
      this.stickNub.style.transform = `translate(${(this.joy.x * maxR).toFixed(1)}px, ${(this.joy.y * maxR).toFixed(1)}px)`;
    };

    this.stickBase.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this._joyPid = e.pointerId;
      this.stickBase.setPointerCapture?.(e.pointerId);
      moveStick(e);
    });
    this.stickBase.addEventListener('pointermove', (e) => {
      if (e.pointerId === this._joyPid) moveStick(e);
    });
    const endStick = (e) => {
      if (e.pointerId !== this._joyPid) return;
      this._joyPid = null;
      this.joy.x = 0; this.joy.y = 0; this.joy.sprint = false;
      this.stickNub.style.transform = '';
    };
    this.stickBase.addEventListener('pointerup', endStick);
    this.stickBase.addEventListener('pointercancel', endStick);

    this.lookZone.addEventListener('pointerdown', (e) => {
      if (this._lookPid !== null) return;
      this._lookPid = e.pointerId;
      this._lookLast.x = e.clientX;
      this._lookLast.y = e.clientY;
      this.lookZone.setPointerCapture?.(e.pointerId);
    });
    this.lookZone.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this._lookPid) return;
      const dx = e.clientX - this._lookLast.x;
      const dy = e.clientY - this._lookLast.y;
      this._lookLast.x = e.clientX;
      this._lookLast.y = e.clientY;
      this.handlers.onAimDelta?.(dx, dy);
    });
    const endLook = (e) => {
      if (e.pointerId === this._lookPid) this._lookPid = null;
    };
    this.lookZone.addEventListener('pointerup', endLook);
    this.lookZone.addEventListener('pointercancel', endLook);

    this.root.querySelectorAll('[data-tap]').forEach((btn) => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.handlers.onAction?.(btn.dataset.tap);
      });
    });

    this.root.querySelectorAll('[data-hold="fire"]').forEach((btn) => {
      const start = (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.firing = true;
        btn.classList.add('active');
        this.handlers.onFireStart?.();
      };
      const stop = () => {
        this.firing = false;
        btn.classList.remove('active');
      };
      btn.addEventListener('pointerdown', start);
      btn.addEventListener('pointerup', stop);
      btn.addEventListener('pointercancel', stop);
      btn.addEventListener('pointerleave', stop);
    });

    this.root.querySelectorAll('[data-vhold]').forEach((btn) => {
      const k = btn.dataset.vhold;
      const on = (e) => { e.preventDefault(); e.stopPropagation(); this.vehicleBtns[k] = 1; btn.classList.add('active'); };
      const off = () => { this.vehicleBtns[k] = 0; btn.classList.remove('active'); };
      btn.addEventListener('pointerdown', on);
      btn.addEventListener('pointerup', off);
      btn.addEventListener('pointercancel', off);
      btn.addEventListener('pointerleave', off);
    });
  }
}
