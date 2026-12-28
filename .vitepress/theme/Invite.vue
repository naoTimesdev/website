<script setup lang="ts">
import { computed, reactive } from 'vue';
import InviteToggle from './components/InviteToggle.vue';

const DEFAULT_URL = "https://discord.com/oauth2/authorize?client_id=558256913926848537&permissions=9107750112326&scope=bot%20applications.commands";

class Perms {
  id: string;
  name: string;
  value: number;
  oauth: boolean;
  strict: boolean;

  constructor(id: string, name: string, value: number, oauth = false, strict = false) {
    this.id = id
    this.name = name;
    this.value = value;
    this.oauth = oauth;
    this.strict = strict;
  }
}

const Permissions = {
  // General
  administrator: new Perms("administrator", "Administrator", 8, true),
  view_audit_log: new Perms("view_audit_log", "View Audit Log", 128),
  manage_guild: new Perms("manage_guild", "Manage Server", 32, true),
  manage_role: new Perms("manage_role", "Manage Roles", 268435456, true),
  manage_channels: new Perms("manage_channels", "Manage Channels", 16, true),
  kick_members: new Perms("kick_members", "Kick Members", 2, true),
  ban_members: new Perms("ban_members", "Ban Members", 4, true),
  create_invites: new Perms("create_invites", "Create Instant Invite", 1),
  change_nickname: new Perms("change_nickname", "Change Nickname", 67108864),
  manage_nickname: new Perms("manage_nickname", "Manage Nickname", 134217728),
  manage_expressions: new Perms("manage_expressions", "Manage Expressions", 1073741824),
  create_expressions: new Perms("create_expressions", "Create Expressions", 8796093022208),
  manage_webhook: new Perms("manage_webhook", "Manage Webhooks", 536870912, true),
  view_channel: new Perms("view_channel", "View Channels", 1024, false, true),
  manage_events: new Perms("manage_events", "Manage Events", 8589934592),
  create_events: new Perms("create_events", "Create Events", 17592186044416),
  moderate_members: new Perms("moderate_members", "Moderate Members", 1099511627776),
  view_guild_insights: new Perms("view_guild_insights", "View Server Insights", 524288),
  view_guild_subs_insights: new Perms("view_guild_subs_insights", "View Server Subscription Insights", 2199023255552),
  // Text
  send_messages: new Perms("send_messages", "Send Messages", 2048, false, true),
  use_public_threads: new Perms("use_public_threads", "Create Public Threads", 34359738368, false, true),
  use_private_threads: new Perms("use_private_threads", "Create Private Threads", 68719476736),
  send_messages_in_threads: new Perms("send_messages_in_threads", "Send Messages in Threads", 274877906944, false, true),
  send_tts_messages: new Perms("send_tts_messages", "Send TTS Messages", 4096),
  manage_messages: new Perms("manage_messages", "Manage Messages", 8192, true),
  manage_threads: new Perms("manage_threads", "Manage Threads", 17179869184, true),
  embed_links: new Perms("embed_links", "Embed Links", 16384, false, true),
  attach_files: new Perms("attach_files", "Attach Files", 32768, false, true),
  read_messages_history: new Perms("read_messages_history", "Read Messages History", 65536),
  mention_everyone: new Perms("mention_everyone", "Mention Everyone", 131072),
  external_emojis: new Perms("external_emojis", "Use External Emojis", 262144, false, true),
  external_stickers: new Perms("external_stickers", "Use External Stickers", 137438953472),
  use_slash_commands: new Perms("use_slash_commands", "Use Slash Commands", 2147483648, false, true),
  use_embedded_activities: new Perms("use_embedded_activities", "Use Embeddeed Activities", 549755813888),
  use_external_apps: new Perms("use_external_apps", "Use External Apps", 1125899906842624),
  create_polls: new Perms("create_polls", "Create Polls", 562949953421312),
  add_reactions: new Perms("add_reactions", "Add Reactions", 64, false, true),
  // Voice
  connect_voice: new Perms("connect_voice", "Connect", 1048576),
  speak_voice: new Perms("speak_voice", "Speak", 2097152),
  stream_video: new Perms("stream_video", "Video", 512),
  mute_members: new Perms("mute_members", "Mute Members", 4194304),
  deafen_members: new Perms("deafen_members", "Deafen Members", 8388608),
  move_members: new Perms("move_members", "Move Members", 16777216),
  use_voice_activity: new Perms("use_voice_activity", "Use Voice Activity", 33554432),
  start_activities: new Perms("start_activities", "Start Activities", 549755813888),
  priority_speaker: new Perms("priority_speaker", "Priority Speaker", 256),
  stage_request_speak: new Perms("stage_request_speak", "Request to Speak", 4294967296),
  use_soundboard: new Perms("use_soundboard", "Use Soundboard", 4398046511104),
  use_external_sounds: new Perms("use_external_sounds", "Use External Sounds", 35184372088832),
}

interface Feature {
  id: string;
  title: string;
  permissions: Perms[];
  strict?: boolean;
}

const FEATURES_SETS: Feature[] = [
  {
    id: "base",
    title: "Base (Semua hal yang diperlukan agar naoTimes dapat jalan)",
    permissions: Object.values(Permissions).filter((perm) => perm.strict),
    strict: true,
  },
  {
    id: "showtimes",
    title: "Showtimes (Buat role garapan otomatis)",
    permissions: [Permissions.manage_role],
  },
  {
    id: "musik",
    title: "Pemutar Musik",
    permissions: [Permissions.connect_voice, Permissions.speak_voice],
  },
  {
    id: "vote_base",
    title: "Voting dan Giveaway",
    permissions: [Permissions.read_messages_history],
  },
  {
    id: "vote_kick",
    title: "Vote Kick",
    permissions: [Permissions.read_messages_history, Permissions.kick_members],
  },
  {
    id: "vote_ban",
    title: "Vote Ban",
    permissions: [Permissions.read_messages_history, Permissions.ban_members],
  },
  {
    id: "emote",
    title: "Salin Emote (/alat emotesteal)",
    permissions: [Permissions.create_expressions],
  },
]

const GeneralPerms = [
  Permissions.administrator,
  Permissions.view_audit_log,
  Permissions.manage_guild,
  Permissions.manage_role,
  Permissions.manage_channels,
  Permissions.kick_members,
  Permissions.ban_members,
  Permissions.create_invites,
  Permissions.change_nickname,
  Permissions.manage_nickname,
  Permissions.manage_expressions,
  Permissions.create_expressions,
  Permissions.manage_webhook,
  Permissions.view_channel,
  Permissions.manage_events,
  Permissions.create_events,
  Permissions.moderate_members,
  Permissions.view_guild_insights,
  Permissions.view_guild_subs_insights,
];
const TextPerms = [
  Permissions.send_messages,
  Permissions.use_public_threads,
  Permissions.use_private_threads,
  Permissions.send_messages_in_threads,
  Permissions.send_tts_messages,
  Permissions.manage_messages,
  Permissions.manage_threads,
  Permissions.embed_links,
  Permissions.attach_files,
  Permissions.read_messages_history,
  Permissions.mention_everyone,
  Permissions.external_emojis,
  Permissions.external_stickers,
  Permissions.add_reactions,
  Permissions.use_slash_commands,
  Permissions.use_embedded_activities,
  Permissions.use_external_apps,
  Permissions.create_polls,
];
const VoicePerms = [
  Permissions.connect_voice,
  Permissions.speak_voice,
  Permissions.stream_video,
  Permissions.mute_members,
  Permissions.deafen_members,
  Permissions.move_members,
  Permissions.use_voice_activity,
  Permissions.priority_speaker,
  Permissions.stage_request_speak,
  Permissions.use_soundboard,
  Permissions.use_external_sounds,
];

const inviteState = reactive({
  perms: Object.fromEntries(Object.values(Permissions).map((perm) => [perm.id, perm.strict])),
  features: Object.fromEntries(FEATURES_SETS.map((feature) => [feature.id, true])),
});
for (const perm of FEATURES_SETS.flatMap((feature) => feature.permissions)) {
  inviteState.perms[perm.id] = true;
}

const toggleFeature = (feature: Feature, value: boolean) => {
  if (feature.strict || inviteState.perms.administrator) return;

  inviteState.features[feature.id] = value;
  // Turning a feature off keeps the permissions that another active feature needs
  const needed = FEATURES_SETS.filter(({ id }) => inviteState.features[id]).flatMap(({ permissions }) => permissions);
  for (const perm of feature.permissions) {
    inviteState.perms[perm.id] = needed.includes(perm);
  }
}

const togglePerm = (perm: Perms, value: boolean) => {
  if (perm.strict || (perm.id !== 'administrator' && inviteState.perms.administrator)) return;

  inviteState.perms[perm.id] = value;
  if (!value) {
    for (const feature of FEATURES_SETS) {
      if (feature.permissions.includes(perm)) inviteState.features[feature.id] = false;
    }
  }
}

const inviteLink = computed(() => {
  let perms = Object.values(Permissions)
    .filter((perm) => inviteState.perms[perm.id])
    .reduce((total, perm) => total + perm.value, 0);

  const clientId = "558256913926848537";
  if (inviteState.perms.administrator) {
    perms = Permissions.administrator.value;
  }

  return `https://discord.com/api/oauth2/authorize?client_id=${clientId}&permissions=${perms}&integration_type=0&scope=bot+applications.commands`;
})
</script>

<template>
    <div class="invite-wrapper">
      <div class="flex-invite">
        <div class="flex-invite-content">
          <h2 class="head-text">Fitur yang diinginkan</h2>
          <InviteToggle v-for="feature in FEATURES_SETS" :pid="feature.id" :invite="inviteState.features[feature.id]" @toggle="(value) => toggleFeature(feature, value)" :globalToggle="inviteState.perms.administrator" :strict="feature.strict">
            {{ feature.title }}
          </InviteToggle>
        </div>
        <div class="flex-invite-content" :style='{ alignItems: "center" }'>
          <div class="flex-invite gap-invite" :style='{ margin: "0rem" }'>
            <div class="flex-invite-content">
              <h2 class="head-text">General Permissions</h2>
              <InviteToggle v-for="perm in GeneralPerms" :pid="perm.id" :invite="inviteState.perms[perm.id]" @toggle="(value) => togglePerm(perm, value)" :strict="perm.strict" :oauth="perm.oauth" :globalToggle="inviteState.perms.administrator">
                {{ perm.name }}
              </InviteToggle>
            </div>
            <div class="flex-invite-content">
              <h2 class="head-text">Text Permissions</h2>
              <InviteToggle v-for="perm in TextPerms" :pid="perm.id" :invite="inviteState.perms[perm.id]" @toggle="(value) => togglePerm(perm, value)" :strict="perm.strict" :oauth="perm.oauth" :globalToggle="inviteState.perms.administrator">
                {{ perm.name }}
              </InviteToggle>
            </div>
            <div class="flex-invite-content">
              <h2 class="head-text">Voice Permissions</h2>
              <InviteToggle v-for="perm in VoicePerms" :pid="perm.id" :invite="inviteState.perms[perm.id]" @toggle="(value) => togglePerm(perm, value)" :strict="perm.strict" :oauth="perm.oauth" :globalToggle="inviteState.perms.administrator">
                {{ perm.name }}
              </InviteToggle>
            </div>
          </div>
          <div class="flex-invite into-columnist">
            <p>Jika ada <span class="color-oauth color-auth-click">warna ini</span>...</p>
            <p>Anda harus mengaktifkan 2FA (Two-Factor Authentication) di akun anda.</p>
          </div>
          <div class="flex-invite into-columnist">
            <p>Jika anda tidak bisa menggunakan sistem invite, Silakan gunakan <a :href="DEFAULT_URL">link berikut</a></p>
          </div>
        </div>
      </div>
      <div class="flex-invite">
        <a :href="inviteLink" class="invite-button">
          Invite
        </a>
      </div>
    </div>
</template>

<style scoped>
.head-text {
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0;
  margin-bottom: 0.5rem;
}

.gap-invite {
  gap: 1rem;
}

.color-auth-click {
  cursor: pointer;
  user-select: none;
}

.into-columnist {
  display: flex;
  flex-direction: column;
  text-align: center;
  margin: 0rem;
  padding-top: 0.5rem;
}

.invite-button {
  display: inline-block;
  border: 1px solid transparent;
  text-align: center;
  font-weight: 600;
  white-space: nowrap;
  transition: color 0.25s, border-color 0.25s, background-color 0.25s;
  border-radius: 5px;
  padding: 0 20px;
  line-height: 38px;
  font-size: 14px;

  border-color: var(--vp-button-brand-border);
  color: var(--vp-button-brand-text);
  background-color: var(--vp-button-brand-bg);
}

.invite-button:hover {
  border-color: var(--vp-button-brand-hover-border);
  color: var(--vp-button-brand-hover-text);
  background-color: var(--vp-button-brand-hover-bg);
}
</style>