// Auto-generated from AllScripts.pdf
const SCRIPT_DATA = [
  {
    name: "Editor Tools",
    scripts: [
      {
        id: "Editor__AchievementResetTool",
        path: "Editor\\AchievementResetTool.cs",
        name: "AchievementResetTool.cs",
        description: `Unity Editor window (Tools → Reset Achievement) that clears specific Steam achievements during development. Requires Play mode and Steam to be initialized so it can call SteamUserStats.ClearAchievement.`,
        code: `using UnityEditor;
using UnityEngine;
using Steamworks;

public class AchievementResetTool : EditorWindow
{
    [MenuItem("Tools/Reset Achievement")]
    public static void ShowWindow()
    {
        GetWindow<AchievementResetTool>("Reset Achievement");
    }

    private string achievementId = "Grenade_Kill";

    void OnGUI()
    {
        GUILayout.Label("Steam Achievement Reset", EditorStyles.boldLabel);
        achievementId = EditorGUILayout.TextField("Achievement ID", achievementId);

        if (!Application.isPlaying)
        {
            EditorGUILayout.HelpBox("Enter Play mode first to initialize Steam.", MessageType.Warning);
            return;
        }

        if (!SteamManager.Initialized)
        {
            EditorGUILayout.HelpBox("Steam is not initialized.", MessageType.Error);
            return;
        }

        if (GUILayout.Button("Reset " + achievementId))
        {
            SteamUserStats.ClearAchievement(achievementId);
            SteamUserStats.StoreStats();
            Debug.Log("Reset achievement: " + achievementId);
        }
    }
}`,
      },
      {
        id: "Editor__GenerateRadioVoicesMenu",
        path: "Editor\\GenerateRadioVoicesMenu.cs",
        name: "GenerateRadioVoicesMenu.cs",
        description: `Editor menu items under Assets/Generate Voices that launch PowerShell .ps1 scripts to synthesize TTS voice clips for in-game radio chatter — covers Radio, Encouragement, Alien, Intro, and Streak voice sets.`,
        code: `using UnityEditor;
using UnityEngine;
using System.IO;
using System.Diagnostics;

public static class GenerateRadioVoicesMenu
{
    [MenuItem("Tools/Generate Radio + Banter Voices (Windows TTS)")]
    static void Generate()
    {
        string ps1 = Path.GetFullPath(Path.Combine(Application.dataPath, "Editor/GenerateRadioVoices.ps1"));
        if (!File.Exists(ps1))
        {
            UnityEngine.Debug.LogError("Script not found: " + ps1);
            return;
        }

        var psi = new ProcessStartInfo
        {
            FileName        = "powershell.exe",
            Arguments       = $"-ExecutionPolicy Bypass -File \\"{ps1}\\"",
            UseShellExecute  = false,
            RedirectStandardOutput = true,
            RedirectStandardError  = true,
            CreateNoWindow  = true,
        };

        UnityEngine.Debug.Log("[RadioVoices] Generating TTS clips ? this may take 30-60 seconds...");

        using var proc = Process.Start(psi);
        string output = proc.StandardOutput.ReadToEnd();
        string errors = proc.StandardError.ReadToEnd();
        proc.WaitForExit();

        if (!string.IsNullOrEmpty(output)) UnityEngine.Debug.Log(output);
        if (!string.IsNullOrEmpty(errors)) UnityEngine.Debug.LogWarning(errors);

        AssetDatabase.Refresh();
        UnityEngine.Debug.Log("[RadioVoices] Done. Check Assets/Resources/VoiceOvers/Radio/");
    }

    [MenuItem("Tools/Generate Encouragement Voices (Windows TTS)")]
    static void GenerateEncouragement()
    {
        string ps1 = Path.GetFullPath(Path.Combine(Application.dataPath, "Editor/GenerateEncouragementVoices.ps1")
      );
        if (!File.Exists(ps1)) { UnityEngine.Debug.LogError("Script not found: " + ps1); return; }

        var psi = new ProcessStartInfo
        {
            FileName               = "powershell.exe",
            Arguments              = $"-ExecutionPolicy Bypass -File \\"{ps1}\\"",
            UseShellExecute        = false,
            RedirectStandardOutput = true,
            RedirectStandardError  = true,
            CreateNoWindow         = true,
        };

        UnityEngine.Debug.Log("[EncouragementVoices] Generating ? this may take 15 seconds...");
        using var proc = Process.Start(psi);
        string output = proc.StandardOutput.ReadToEnd();
        string errors = proc.StandardError.ReadToEnd();
        proc.WaitForExit();

        if (!string.IsNullOrEmpty(output)) UnityEngine.Debug.Log(output);
        if (!string.IsNullOrEmpty(errors)) UnityEngine.Debug.LogWarning(errors);

        AssetDatabase.Refresh();
        UnityEngine.Debug.Log("[EncouragementVoices] Done. Check Assets/Resources/VoiceOvers/Encouragement/");
    }

    [MenuItem("Tools/Generate Alien Voices (Windows TTS)")]
    static void GenerateAlien()
    {
        string ps1 = Path.GetFullPath(Path.Combine(Application.dataPath, "Editor/GenerateAlienVoices.ps1"));
        if (!File.Exists(ps1)) { UnityEngine.Debug.LogError("Script not found: " + ps1); return; }

        var psi = new ProcessStartInfo
        {
            FileName               = "powershell.exe",
            Arguments              = $"-ExecutionPolicy Bypass -File \\"{ps1}\\"",
            UseShellExecute        = false,
            RedirectStandardOutput = true,
            RedirectStandardError  = true,
            CreateNoWindow         = true,
        };

        UnityEngine.Debug.Log("[AlienVoices] Generating ? this may take 15 seconds...");
        using var proc = Process.Start(psi);
        string output = proc.StandardOutput.ReadToEnd();
        string errors = proc.StandardError.ReadToEnd();
        proc.WaitForExit();

        if (!string.IsNullOrEmpty(output)) UnityEngine.Debug.Log(output);
        if (!string.IsNullOrEmpty(errors)) UnityEngine.Debug.LogWarning(errors);

        AssetDatabase.Refresh();
        UnityEngine.Debug.Log("[AlienVoices] Done. Check Assets/Resources/VoiceOvers/Alien/");
    }

    [MenuItem("Tools/Generate Intro Voices (Windows TTS)")]
    static void GenerateIntro()
    {
        string ps1 = Path.GetFullPath(Path.Combine(Application.dataPath, "Editor/GenerateIntroVoices.ps1"));
        if (!File.Exists(ps1)) { UnityEngine.Debug.LogError("Script not found: " + ps1); return; }

        var psi = new ProcessStartInfo
        {
            FileName               = "powershell.exe",
            Arguments              = $"-ExecutionPolicy Bypass -File \\"{ps1}\\"",
            UseShellExecute        = false,
            RedirectStandardOutput = true,
            RedirectStandardError  = true,
            CreateNoWindow         = true,
        };

        UnityEngine.Debug.Log("[IntroVoices] Generating...");
        using var proc = Process.Start(psi);
        string output = proc.StandardOutput.ReadToEnd();
        string errors = proc.StandardError.ReadToEnd();
        proc.WaitForExit();

        if (!string.IsNullOrEmpty(output)) UnityEngine.Debug.Log(output);
        if (!string.IsNullOrEmpty(errors)) UnityEngine.Debug.LogWarning(errors);

        AssetDatabase.Refresh();
        UnityEngine.Debug.Log("[IntroVoices] Done. Check Assets/Resources/VoiceOvers/Intro/");
    }

    [MenuItem("Tools/Replay Intro (reset seen flag)")]
    static void ResetIntroSeen()
    {
        PlayerPrefs.DeleteKey("IntroSeen");
        PlayerPrefs.Save();
        UnityEngine.Debug.Log("[Intro] Reset. The intro plays next time the Menu scene loads.");
    }

    [MenuItem("Tools/Generate Streak + Multi-Kill Voices (Windows TTS)")]
    static void GenerateStreak()
    {
        string ps1 = Path.GetFullPath(Path.Combine(Application.dataPath, "Editor/GenerateStreakVoices.ps1"));
        if (!File.Exists(ps1)) { UnityEngine.Debug.LogError("Script not found: " + ps1); return; }

        var psi = new ProcessStartInfo
        {
            FileName               = "powershell.exe",
            Arguments              = $"-ExecutionPolicy Bypass -File \\"{ps1}\\"",
            UseShellExecute        = false,
            RedirectStandardOutput = true,
            RedirectStandardError  = true,
            CreateNoWindow         = true,
        };

        UnityEngine.Debug.Log("[StreakVoices] Generating...");
        using var proc = Process.Start(psi);
        string output = proc.StandardOutput.ReadToEnd();
        string errors = proc.StandardError.ReadToEnd();
        proc.WaitForExit();

        if (!string.IsNullOrEmpty(output)) UnityEngine.Debug.Log(output);
        if (!string.IsNullOrEmpty(errors)) UnityEngine.Debug.LogWarning(errors);

        AssetDatabase.Refresh();
        UnityEngine.Debug.Log("[StreakVoices] Done. Check Assets/Resources/VoiceOvers/ for KillStreak.wav and Mult
      iKill.wav");
    }
}`,
      },
      {
        id: "Editor__HitboxAutoGenerator",
        path: "Editor\\HitboxAutoGenerator.cs",
        name: "HitboxAutoGenerator.cs",
        description: `Editor window that walks a zombie's bone hierarchy and auto-creates hitbox colliders: sphere on the head (3× multiplier), box on the torso, and capsule on arms/legs. Saves manual setup time for each zombie variant.`,
        code: `using UnityEngine;
using UnityEditor;

public class HitboxAutoGenerator : EditorWindow
{
    private GameObject zombieRoot;
    private float limbRadius = 0.1f;
    private float torsoScale = 0.25f;

    [MenuItem("Tools/Hitbox Auto-Generator")]
    public static void ShowWindow()
    {
        GetWindow<HitboxAutoGenerator>("Hitbox Generator");
    }

    void OnGUI()
    {
        GUILayout.Label("Zombie Hitbox Generator", EditorStyles.boldLabel);

        zombieRoot = (GameObject)EditorGUILayout.ObjectField("Zombie Root", zombieRoot, typeof(GameObject), true);
        limbRadius = EditorGUILayout.FloatField("Limb Radius", limbRadius);
        torsoScale = EditorGUILayout.FloatField("Torso Scale", torsoScale);

        if (GUILayout.Button("Generate Hitboxes"))
        {
            if (zombieRoot != null)
                GenerateHitboxes();
            else
                Debug.LogWarning("Assign a zombie root object first.");
        }
    }

    void GenerateHitboxes()
    {
        Transform[] bones = zombieRoot.GetComponentsInChildren<Transform>();

        foreach (Transform bone in bones)
        {
            string name = bone.name.ToLower();

            // HEAD
            if (name.Contains("head"))
            {
                CreateSphereHitbox(bone, "Head", 3);
            }

            // SPINE / CHEST / HIPS
            else if (name.Contains("spine") || name.Contains("chest") || name.Contains("hips"))
            {
                CreateBoxHitbox(bone, "Torso", 1);
            }

            // ARMS
            else if (name.Contains("upperarm") || name.Contains("lowerarm") || name.Contains("forearm"))
            {
                CreateCapsuleHitbox(bone, "Arm", 1);
            }

            // LEGS
            else if (name.Contains("thigh") || name.Contains("calf") || name.Contains("shin"))
            {
                CreateCapsuleHitbox(bone, "Leg", 1);
            }
        }

        Debug.Log("Hitboxes generated successfully.");
    }

    void CreateSphereHitbox(Transform bone, string part, int multiplier)
    {
        GameObject hb = new GameObject("Hitbox_" + part);
        hb.transform.SetParent(bone);
        hb.transform.localPosition = Vector3.zero;
        hb.transform.localRotation = Quaternion.identity;

        SphereCollider col = hb.AddComponent<SphereCollider>();
        col.radius = 0.15f;

        AddHitboxScript(hb, part, multiplier);
    }

    void CreateBoxHitbox(Transform bone, string part, int multiplier)
    {
        GameObject hb = new GameObject("Hitbox_" + part);
        hb.transform.SetParent(bone);
        hb.transform.localPosition = Vector3.zero;
        hb.transform.localRotation = Quaternion.identity;

        BoxCollider col = hb.AddComponent<BoxCollider>();
        col.size = Vector3.one * torsoScale;

        AddHitboxScript(hb, part, multiplier);
    }

    void CreateCapsuleHitbox(Transform bone, string part, int multiplier)
    {
        GameObject hb = new GameObject("Hitbox_" + part);
        hb.transform.SetParent(bone);
        hb.transform.localPosition = Vector3.zero;
        hb.transform.localRotation = Quaternion.identity;

        CapsuleCollider col = hb.AddComponent<CapsuleCollider>();
        col.radius = limbRadius;
        col.height = bone.localScale.y * 1.5f;

        AddHitboxScript(hb, part, multiplier);
    }

    void AddHitboxScript(GameObject hb, string part, int multiplier)
    {
        Hitbox hitbox = hb.AddComponent<Hitbox>();
        hitbox.bodyPart = part;
        hitbox.damageMultiplier = multiplier;
    }
}`,
      },
      {
        id: "Editor__PlayerSkillEditor",
        path: "Editor\\PlayerSkillEditor.cs",
        name: "PlayerSkillEditor.cs",
        description: `Editor window (Tools → Player Skill) that lets developers instantly set the player's cumulative kill count to preset milestones — Noob (0), Rookie (50), Soldier (125), Veteran (225), Pro (325), Expert (425) — for rapid skill-progression testing.`,
        code: `using UnityEditor;
using UnityEngine;

public class PlayerSkillEditor : EditorWindow
{
    private int killValue;

    [MenuItem("Tools/Player Skill Editor")]
    static void Open() => GetWindow<PlayerSkillEditor>("Player Skill Editor");

    void OnEnable()
    {
        killValue = PlayerPrefs.GetInt("Skill_TotalKills", 0);
    }

    void OnGUI()
    {
        int current = PlayerPrefs.GetInt("Skill_TotalKills", 0);

        EditorGUILayout.LabelField("Current Kills", current.ToString(), EditorStyles.boldLabel);
        EditorGUILayout.Space();

        killValue = EditorGUILayout.IntField("Set Kills To", killValue);
        killValue = Mathf.Max(0, killValue);

        if (GUILayout.Button("Apply"))
            SetKills(killValue);

        EditorGUILayout.Space();
        EditorGUILayout.LabelField("Presets", EditorStyles.boldLabel);

        EditorGUILayout.BeginHorizontal();
        if (GUILayout.Button("Noob (0)"))       SetKills(0);
        if (GUILayout.Button("Rookie (50)"))    SetKills(50);
        if (GUILayout.Button("Soldier (125)"))  SetKills(125);
        if (GUILayout.Button("Veteran (225)"))  SetKills(225);
        if (GUILayout.Button("Pro (325)"))      SetKills(325);
        if (GUILayout.Button("Expert (425)"))   SetKills(425);
        EditorGUILayout.EndHorizontal();

        EditorGUILayout.Space();
        if (GUILayout.Button("Reset to 0", EditorStyles.miniButton))
            SetKills(0);

        EditorGUILayout.Space();
        EditorGUILayout.LabelField("Debug", EditorStyles.boldLabel);
        bool currentHardcore = PlayerPrefs.GetInt("hardcoreAim", 0) == 1;
        EditorGUILayout.LabelField("Hardcore Aim (PlayerPrefs)", currentHardcore ? "ON" : "OFF");
        if (GUILayout.Button("Force Hardcore Aim OFF"))
        {
            PlayerPrefs.SetInt("hardcoreAim", 0);
            PlayerPrefs.Save();
            Repaint();
        }
    }

    void SetKills(int kills)
    {
        killValue = kills;
        PlayerPrefs.SetInt("Skill_TotalKills", kills);
        // In Play mode the running game keeps its own copy, so update that too
        if (Application.isPlaying && PlayerSkill.Instance != null) PlayerSkill.Instance.SetKills(kills);
        PlayerPrefs.Save();
        Debug.Log($"[PlayerSkill] Kills set to {kills}");
        Repaint();
    }
}`,
      },
    ],
  },
  {
    name: "Core Gameplay",
    scripts: [
      {
        id: "Scripts__GameManager",
        path: "Scripts\\GameManager.cs",
        name: "GameManager.cs",
        description: `Central singleton — the heartbeat of a solo run. Tracks score, kills, accuracy, and shotsFired. Registers Steam achievement callbacks. Handles grenade drops on kill streaks, multi-kill bonuses, wave-clear bonuses, power-up timers, and all state transitions: EndGame(bool), RestartRun(), QuitToMap(), ResetGame().`,
        code: `using Steamworks;
using UnityEngine;
using UnityEngine.SceneManagement;

public class GameManager : MonoBehaviour
{
    [SerializeField] private string menuSceneName = "Menu";
    [SerializeField] private string mapSceneName  = "Map";
    public SystemSettings settings;

    [Header("Dev")]
    public bool clearSaveOnStart = false;

    [Header("Level Progress")]
    public int levelIndex = 0;  // set this per-scene (0=Game, 1=Game2, 2=Game3)

    public static GameManager Instance;

    /// <summary>Set to true by ShooterNetworkManager before scene load to enable 2-player difficulty.</summary>
    public static bool isTwoPlayer = false;

    public ZombieSpawner spawner;
    public GrenadeThrow grenadeThrow;
    public WeaponManager weaponManager;

    public int totalTargets = 259;
    public int shotsFired = 0;
    public int targetsHit = 0;
    public int zombiesKilled = 0;
    public int score = 0;
    private bool grenadeKillAchieved = false;
    private bool firstBloodAchieved = false;
    private bool killaAchieved = false;
    private bool mowEmDownAchieved = false;

    [Header("Scoring")]
    public int pointsPerKill = 100;
    public int headshotBonus = 50;
    public int waveClearAccuracyBonus = 500;

    [Header("Grenade Drops")]
    public GameObject grenadeCratePrefab;
    [Range(0f, 1f)] public float grenadeDropChance = 0.05f;
    public float grenadeDropHeight = 8f;

    [SerializeField]
    private int targetResetValue = 259; 
    

    public float Accuracy
    {
        get
        {
            if (shotsFired == 0) return 0f;
            return Mathf.Min((float)targetsHit / shotsFired * 100f, 100f);
        }
    }


    void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this;
        Time.timeScale = 1f;
#if UNITY_EDITOR
        if (clearSaveOnStart) PlayerPrefs.DeleteAll();
#endif
        if(spawner == null)
            spawner = FindFirstObjectByType<ZombieSpawner>();

        settings.Load();
        settings.Apply();


    }


    private void Update()
    {

        // With the skill menu open, Escape only closes that menu
        if (Input.GetKeyDown(KeyCode.Escape) && !SkillTreeUI.OwnsEscape)
        {
            string scene = SceneManager.GetActiveScene().name;
            var sd = SettingsDocument.Instance;
            bool settingsUsedEscape = sd != null &&
                (sd.IsOpen || sd.IsListening || Time.unscaledTime - sd.LastBindTime < 0.25f);
            if (settingsUsedEscape)
            {
                // Escape that just cancelled a rebind leaves settings open; otherwise it closes them
                if (!sd.IsListening && Time.unscaledTime - sd.LastBindTime >= 0.25f) sd.Close();
            }
            else if (scene == menuSceneName)
            {
                Application.Quit();
#if UNITY_EDITOR
                UnityEditor.EditorApplication.isPlaying = false;
#endif
            }
            else if (scene == mapSceneName)
            {
                SceneManager.LoadScene(menuSceneName);
            }
            else
            {
                // During play Escape toggles the pause menu (PauseMenu handles it);
                // on the skill tree or final score screen it still leaves to the map
                bool pauseHandlesIt = HUDManager.Instance != null && (PauseMenu.IsPaused || Time.timeScale > 0f);
                if (!pauseHandlesIt) QuitToMap();
            }

        }
    }

    public void TryDropGrenadeCrate(Vector3 position)
    {
        if (grenadeCratePrefab == null) return;
        if (SkillTreeManager.Instance != null && !SkillTreeManager.Instance.grenadeDropsUnlocked) return;
        float chance = grenadeDropChance;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.doubleDropUnlocked)
            chance = Mathf.Min(chance * 2f, 1f);
        if (Random.value <= chance)
        {
            Vector3 spawnPos = position + Vector3.up * grenadeDropHeight + Vector3.back * 5f;
            Instantiate(grenadeCratePrefab, spawnPos, Quaternion.identity);
            Narrator.Say("grenade_crate");
        }
    }

    [Header("Multi-Kill Bonus")]
    public int multiKillBonusPerKill = 200;

    public void RegisterGrenadeKill()
    {
        if (grenadeKillAchieved) return;
        if (!SteamManager.Initialized) return;
        grenadeKillAchieved = true;
        SteamUserStats.SetAchievement("Grenade_Kill");
        SteamUserStats.StoreStats();
    }

    public void RegisterMultiKillBonus(int kills)
    {
        int perKill = multiKillBonusPerKill;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.multiKillBonusUnlocked)
            perKill += SkillTreeManager.Instance.multiKillBonusExtra;
        int bonus = kills * perKill;
        if (PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive) bonus *= 2;
        score += bonus;
        Narrator.Say("multi_kill");
        if (UIManager.Instance != null)
        {
            UIManager.Instance.UpdateScore(score);
            WavePopup popup = Object.FindFirstObjectByType<WavePopup>();
            if (popup != null) popup.ShowMessage("MULTI-KILL! +" + bonus.ToString("N0"));
        }
    }

    [Header("Hit Scoring")]
    public int bodyHitPoints = 10;
    [Range(0f, 1f)] public float limbHitMultiplier = 0.5f;
    public int headshotHitBonus = 25;
    public int helmetHitPoints = 1;
    public int helmetPopPoints = 5;

    public void RegisterHelmetScore(bool popped)
    {
        score += popped ? helmetPopPoints : helmetHitPoints;
        if (UIManager.Instance != null)
            UIManager.Instance.UpdateScore(score);
    }

    public void RegisterHitScore(HitType hitType)
    {
        int pts = hitType == HitType.Limb
            ? Mathf.RoundToInt(bodyHitPoints * limbHitMultiplier)
            : bodyHitPoints;
        if (hitType == HitType.Head) pts += headshotHitBonus;
        if (PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive) pts *= 2;
        score += pts;
        if (UIManager.Instance != null)
            UIManager.Instance.UpdateScore(score);
    }

    private bool massacreAchieved = false;

    void CheckKillAchievements()
    {
        if (!SteamManager.Initialized) return;
        if (!firstBloodAchieved && zombiesKilled >= 1)   { firstBloodAchieved = true;  SteamUserStats.SetAchieveme
      nt("First_Blood");  SteamUserStats.StoreStats(); }
        if (!killaAchieved      && zombiesKilled >= 10)  { killaAchieved = true;       SteamUserStats.SetAchieveme
      nt("Killa");        SteamUserStats.StoreStats(); }
        if (!mowEmDownAchieved  && zombiesKilled >= 100) { mowEmDownAchieved = true;   SteamUserStats.SetAchieveme
      nt("Mow_Em_Down");  SteamUserStats.StoreStats(); }
        SteamUserStats.GetStat("totalZombiesKilled", out int totalKills);
        // The stat is only written at EndGame, so add this run's kills
        if (!massacreAchieved && totalKills + zombiesKilled >= 500) { massacreAchieved = true; SteamUserStats.SetA
      chievement("Massacre"); SteamUserStats.StoreStats(); }
    }

    public void RegisterKillScore(bool isHeadshot)
    {
        float streakMult = KillStreakTracker.Instance != null ? KillStreakTracker.Instance.DamageMultiplier : 1f;
        int points = Mathf.RoundToInt(pointsPerKill * streakMult);
        if (isHeadshot)
        {
            int bonus = headshotBonus;
            if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.headshotBonusUnlocked)
                bonus += SkillTreeManager.Instance.headshotBonusExtra;
            points += bonus;
        }
        if (PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive) points *= 2;
        score += points;

        if (UIManager.Instance != null)
            UIManager.Instance.UpdateScore(score);

        CheckKillAchievements();
    }

    public void AddScore(int points)
    {
        if (PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive) points *= 2;
        score += points;
        if (UIManager.Instance != null) UIManager.Instance.UpdateScore(score);
    }

    public void RegisterWaveClearBonus()
    {
        int bonus = Mathf.RoundToInt(waveClearAccuracyBonus * (Accuracy / 100f));
        if (PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive) bonus *= 2;
        score += bonus;

        if (UIManager.Instance != null)
            UIManager.Instance.UpdateScore(score);
    }

    public void RegisterHit()
    {
        targetsHit++;

        

        if (zombiesKilled >= totalTargets)
        {
           
            //EndGame();  // moved to new location 
            
        }
    }
    public void EndDemoGame()
    {
        Time.timeScale = 0f;
        if (UIManager.Instance != null)
            UIManager.Instance.ShowDemoEnd();
    }

    public void EndGame(bool playerWon)
    {
        ClearGrenadeCrates();
        if (UFOSpawner.Instance != null) UFOSpawner.Instance.CancelAll();
        if (PowerUpManager.Instance != null) PowerUpManager.Instance.CancelAll();
        SaveRunResults(playerWon);
        lastRunWon = playerWon;

        Time.timeScale = 0f;
        if (UIManager.Instance != null)
            UIManager.Instance.ShowFinalScore(playerWon);
    }

    private bool lastRunWon;

    // Leaving or restarting mid-run saves it as a loss first
    public void QuitToMap()
    {
        SaveRunResults(false);

        // First time Zone Charlie (the last zone) is won: the credits roll before the map
        if (lastRunWon && levelIndex == 2 && PlayerPrefs.GetInt(ScrollingCredits.SeenKey, 0) == 0)
        {
            lastRunWon = false;
            ScrollingCredits.Play(mapSceneName);
            return;
        }

        Time.timeScale = 1f;
        SceneManager.LoadScene(mapSceneName);
    }

    public void RestartRun()
    {
        SaveRunResults(false);
        if (UIManager.Instance != null) UIManager.Instance.PlayAgain();
    }

    private bool runSaved = false;

    void SaveRunResults(bool playerWon)
    {
        if (runSaved) return;
        runSaved = true;

        if (SteamManager.Initialized)
        {
            if (playerWon && levelIndex == 0) SteamUserStats.SetAchievement("Beat_Level_One");
            if (playerWon && levelIndex == 1) SteamUserStats.SetAchievement("Beat_Level_Two");
            if (playerWon && levelIndex == 2) SteamUserStats.SetAchievement("Beat_The_Game");
            SteamUserStats.GetStat("totalZombiesKilled", out int statStorage);
            SteamUserStats.SetStat("totalZombiesKilled", statStorage + zombiesKilled);
            SteamUserStats.StoreStats();
        }
        LevelProgress.SaveLastScore(levelIndex, score);
        if (playerWon)
            LevelProgress.CompleteLevel(levelIndex, score);
        Debug.Log($"[EndGame] scene={UnityEngine.SceneManagement.SceneManager.GetActiveScene().name} levelIndex={l
      evelIndex} score={score} won={playerWon} lb={(SteamLeaderboards.Instance != null ? "present" : "NULL")}");
        if (score > 0 && SteamLeaderboards.Instance != null)
            SteamLeaderboards.Instance.UploadScore(score, levelIndex);
    }

    void ClearGrenadeCrates()
    {
        foreach (var crate in Object.FindObjectsByType<GrenadeCrate>(FindObjectsSortMode.None))
            Destroy(crate.gameObject);
        foreach (var crate in Object.FindObjectsByType<DoubleDamageCrate>(FindObjectsSortMode.None))
            Destroy(crate.gameObject);
        foreach (var crate in Object.FindObjectsByType<DoublePointsCrate>(FindObjectsSortMode.None))
            Destroy(crate.gameObject);
        foreach (var g in Object.FindObjectsByType<Grenade>(FindObjectsSortMode.None))
            Destroy(g.gameObject);
        foreach (var g in Object.FindObjectsByType<SelfDestroyGrenade>(FindObjectsSortMode.None))
            Destroy(g.gameObject);
    }

    public void ResetGame()
    {
        Time.timeScale = 1f;
        targetsHit = 0;
        shotsFired = 0;
        zombiesKilled = 0;
        score = 0;
        runSaved = false;
        lastRunWon = false;
        grenadeKillAchieved = false;
        firstBloodAchieved = false;
        killaAchieved = false;
        mowEmDownAchieved = false;
        totalTargets = targetResetValue;
        ClearGrenadeCrates();
        if (UIManager.Instance != null) UIManager.Instance.UpdateScore(0);
        Narrator.Reset();

        // If you track spawns or waves, reset them here too
        // currentWave = 1; etc.
        if (spawner != null) spawner.ResetZombies();
        if (KillStreakTracker.Instance != null) KillStreakTracker.Instance.Reset();
        if (KillComboTracker.Instance  != null) KillComboTracker.Instance.ResetCombo();
        if (UFOSpawner.Instance != null) UFOSpawner.Instance.CancelAll();
        if (PowerUpManager.Instance != null) PowerUpManager.Instance.CancelAll();
        if (SkillTreeManager.Instance != null) SkillTreeManager.Instance.Reset();
        if (grenadeThrow != null) grenadeThrow.ResetGrenades();
        if (weaponManager != null) weaponManager.ResetAllWeapons();
        
    }

}`,
      },
      {
        id: "Scripts__WaveManager",
        path: "Scripts\\WaveManager.cs",
        name: "WaveManager.cs",
        description: `Solo wave spawner. For each wave it calls ZombieSpawner, waits for all zombies to die, awards a skill point via SkillTreeManager.AwardPoint(), optionally auto-opens the skill store, then spawns the UFO encounter on configured waves.`,
        code: `using UnityEngine;
using System.Collections.Generic;
using System.Collections;

public class WaveManager : MonoBehaviour
{

    public WavePopup wavePopup;

    


    [System.Serializable]
    public class Wave
    {
        public int enemyCount = 5;
        public float spawnDelay = 0.5f;
        public GameObject zombiePrefabOverride;
        public bool includeBossInMix = false;
        [Range(0f, 1f)]
        public float bossSpawnChance = 0.2f; // 20% chance per spawn
        public GameObject bossPrefab;
    }

    public static WaveManager Instance;

    public List<Wave> waves = new();
    public ZombieSpawner spawner;   // Your existing spawner
    public float timeBetweenWaves = 3f;

#if DEMO_BUILD
    public int demoWaveLimit = 5;
#endif

    public int currentWaveIndex = 0;
    // Wave number for the HUD: switches as soon as the wave is announced
    public int DisplayWave { get; private set; } = 1;
    private bool waveActive = false;
    private bool isSpawning = false;
    private bool isLastWave;

    void Awake()
    {
        Instance = this;
    }

    void Start()
    {
        StartCoroutine(StartNextWave());
        
    }

    void Update()
    {
        if (Time.timeScale == 0f) return;
        if (waveActive && !isSpawning && spawner.ActiveZombieCount <= 0)
        {
            waveActive = false;
            GameManager.Instance.RegisterWaveClearBonus();
            if (UFOSpawner.Instance != null && spawner.spawnZones != null && spawner.spawnZones.Length > 0)
            {
                Vector3 dropPoint = spawner.spawnZones[Random.Range(0, spawner.spawnZones.Length)].GetRandomPoint(
      );
                UFOSpawner.Instance.TrySpawnUFO(dropPoint);
            }

            if (SkillTreeManager.Instance != null)
                SkillTreeManager.Instance.AwardPoint();

            if (currentWaveIndex < waves.Count) Narrator.Say("wave_clear");

            bool autoOpen = GameManager.Instance == null || GameManager.Instance.settings == null
                || GameManager.Instance.settings.autoOpenSkillStore;
            if (autoOpen && SkillTreeUI.Instance != null && currentWaveIndex < waves.Count)
                SkillTreeUI.Instance.Show(() => StartCoroutine(StartNextWave()));
            else
                StartCoroutine(StartNextWave());
        }
    }

    IEnumerator StartNextWave()
    {
        if (currentWaveIndex >= waves.Count)
        {
            Debug.Log("All waves complete!");
            GameManager.Instance.EndGame(true); //player won
            yield break;
        }

#if DEMO_BUILD
        if (currentWaveIndex >= demoWaveLimit)
        {
            GameManager.Instance.EndDemoGame();
            yield break;
        }
#endif

        Wave wave = waves[currentWaveIndex];
        DisplayWave = currentWaveIndex + 1;
        wavePopup.ShowWave(currentWaveIndex + 1);
        Narrator.SayLore(currentWaveIndex + 1);
        if (waves.Count > 1 && currentWaveIndex == waves.Count - 1) Narrator.Say("final_wave");

        yield return new WaitForSeconds(timeBetweenWaves);

        isSpawning = true;
        currentWaveIndex++;

        for (int i = 0; i < wave.enemyCount; i++)
        {
            if (wave.includeBossInMix && Random.value < wave.bossSpawnChance)
                spawner.SpawnZombie(wave.bossPrefab);
            else
                spawner.SpawnZombie(wave.zombiePrefabOverride);

            yield return new WaitForSeconds(wave.spawnDelay);
        }

        isSpawning = false;
        waveActive = true;

    }

    public void ResetWaves()
    {
        StopAllCoroutines();
        currentWaveIndex = 0;
         
        waveActive = false;
        isSpawning = false;
        spawner.ActiveZombieCount = 0;
        StartCoroutine(StartNextWave());
    }

}`,
      },
      {
        id: "Scripts__ZombieHealth",
        path: "Scripts\\ZombieHealth.cs",
        name: "ZombieHealth.cs",
        description: `Solo zombie health logic. Applies damage with an optional multiplier, plays hit sound + material flash, starts BurnEffect on burn damage, applies physics knockback, and runs the death sequence: change layer, swap friction material, trigger death animation, award score + streak logic, optionally drop a grenade, fire onDeath callback.`,
        code: `using System.Collections;
using UnityEngine;

public class ZombieHealth : MonoBehaviour
{
    public System.Action onDeath;
    public int maxHealth = 100;
    public int health = 100;
    public bool lastHitWasHeadshot = false;
    public bool countAsZombieKill = true;
    public bool hasRiseAnimation = true;

    protected Animator anim;
    public bool isDead = false;

    protected virtual void Awake()
    {
#if MULTI_BUILD
        if (GetComponent<MultiZombieHealth>() != null && (Mirror.NetworkServer.active || Mirror.NetworkClient.acti
      ve)) { enabled = false; return; }
#endif
        anim = GetComponent<Animator>();
        anim.SetBool("Dead", isDead);
        health = maxHealth;
    }

    void Start()
    {
        if (!enabled) return;
        if (!hasRiseAnimation) return;
        var walker = GetComponent<ZombieWalker>();
        if (walker != null) walker.enabled = false;
        anim.SetTrigger("Rise");
        StartCoroutine(WaitForRise());
    }

    IEnumerator WaitForRise()
    {
        // Wait for the Rise state to start
        yield return null;
        yield return null;
        AnimatorStateInfo state = anim.GetCurrentAnimatorStateInfo(0);
        while (anim.IsInTransition(0) || anim.GetCurrentAnimatorStateInfo(0).IsName("Rise"))
            yield return null;
        var walker = GetComponent<ZombieWalker>();
        if (walker != null) walker.enabled = true;
    }

    public void ApplyKnockback(Vector3 direction, float force)
    {
        if (TryGetComponent<ZombieWalker>(out var walker))
            walker.Knockback(direction.normalized * force);
    }

    private Coroutine burnCoroutine;

    public void ApplyBurn(float dps, float duration)
    {
        if (isDead) return;
        if (burnCoroutine != null) StopCoroutine(burnCoroutine);
        if (burnEffect == null) burnEffect = BurnEffect.Ignite(transform);
        burnCoroutine = StartCoroutine(BurnRoutine(dps, duration));
#if MULTI_BUILD
        // Let the other player see the flames too
        if (Mirror.NetworkClient.active)
        {
            var networked = GetComponent<MultiZombieHealth>();
            if (networked != null) networked.CmdShowBurn(duration);
        }
#endif
    }

    private BurnEffect burnEffect;
    private Coroutine burnVisualCoroutine;

    // In co-op the host owns zombie health, so this copy's own flag never changes
    bool DeadAnywhere()
    {
        if (isDead) return true;
#if MULTI_BUILD
        var networked = GetComponent<MultiZombieHealth>();
        if (networked != null && networked.isDead) return true;
#endif
        return false;
    }

    /// <summary>
    /// Flames only, no damage: the other player set this zombie on fire and their
    /// machine is dealing the burn damage.
    /// </summary>
    public void ShowBurnVisual(float duration)
    {
        if (burnCoroutine != null) return; // I lit it myself; my own flames are already showing
        if (DeadAnywhere()) return;
        if (burnVisualCoroutine != null) StopCoroutine(burnVisualCoroutine);
        if (burnEffect == null) burnEffect = BurnEffect.Ignite(transform);
        burnVisualCoroutine = StartCoroutine(BurnVisualRoutine(duration));
    }

    IEnumerator BurnVisualRoutine(float duration)
    {
        float elapsed = 0f;
        while (elapsed < duration && !DeadAnywhere())
        {
            elapsed += Time.deltaTime;
            yield return null;
        }
        burnVisualCoroutine = null;
        // If I have since lit it myself, my own burn is in charge of the flames
        if (burnCoroutine == null && burnEffect != null) { burnEffect.Extinguish(); burnEffect = null; }
    }

    IEnumerator BurnRoutine(float dps, float duration)
    {
        float elapsed = 0f;
        while (elapsed < duration && !DeadAnywhere())
        {
            yield return new WaitForSeconds(0.5f);
            elapsed += 0.5f;
            TakeDamage(Mathf.RoundToInt(dps * 0.5f));
        }
        if (burnEffect != null) { burnEffect.Extinguish(); burnEffect = null; }
        burnCoroutine = null;
    }

    public void TakeDamage(int amount)
    {
#if MULTI_BUILD
        // In a network game the host owns zombie health. Grenades, burn and anything else
        // that damages a zombie directly is passed to the networked health instead.
        if (Mirror.NetworkServer.active || Mirror.NetworkClient.active)
        {
            var networked = GetComponent<MultiZombieHealth>();
            if (networked != null) { networked.CmdDealDamage(amount, lastHitWasHeadshot); return; }
        }
#endif
        if (isDead) return;

        int previousHealth = health;
        health -= amount;
        if (UIManager.Instance != null)
        {
            UIManager.Instance.ShowZombieHealth(Mathf.Max(health, 0), maxHealth, this, previousHealth);
        }

        if (health <= 0 && !isDead)
            Die();
        
    }

    static PhysicsMaterial _deadMaterial;

    void Die()
    {

        if (countAsZombieKill) GameManager.Instance.zombiesKilled++;
        GameManager.Instance.RegisterKillScore(lastHitWasHeadshot);
        bool hardcore = GameManager.Instance.settings != null && GameManager.Instance.settings.hardcoreAim;
        if (hardcore && PlayerSkill.Instance != null) PlayerSkill.Instance.RegisterKill();
        isDead = true;

        foreach (Transform t in GetComponentsInChildren<Transform>())
            t.gameObject.layer = 2; // Ignore Raycast

        // Stop movement script
        if (TryGetComponent<ZombieWalker>(out ZombieWalker move))
            move.enabled = false;

        // The walker sets the body's speed every physics step, so turning it off leaves the last
        // speed in place and the corpse slides on. Stop it dead (gravity still applies).
        if (TryGetComponent<Rigidbody>(out var body) && !body.isKinematic)
        {
            body.linearVelocity = new Vector3(0f, body.linearVelocity.y, 0f);
            body.angularVelocity = Vector3.zero;
            
        }

        // High friction on every collider so the body grips the ground and stays put
        if (_deadMaterial == null)
        {
            _deadMaterial = new PhysicsMaterial("ZombieDead")
            {
                dynamicFriction = 1f,
                staticFriction = 1f,
                frictionCombine = PhysicsMaterialCombine.Maximum
            };
        }
        foreach (var col in GetComponentsInChildren<Collider>())
            if (!col.isTrigger) col.material = _deadMaterial;

        // Trigger animation
        anim.SetBool("Dead", isDead);

        if (KillComboTracker.Instance != null) KillComboTracker.Instance.RegisterKill(transform.position);
        if (KillStreakTracker.Instance != null) KillStreakTracker.Instance.RegisterKill();

        onDeath?.Invoke();

        GameManager.Instance.TryDropGrenadeCrate(transform.position);

        Destroy(gameObject, 4f);
    }
}`,
      },
      {
        id: "Scripts__ZombieWalker",
        path: "Scripts\\ZombieWalker.cs",
        name: "ZombieWalker.cs",
        description: `Physics-based zombie AI. Each FixedUpdate it moves toward the camera (solo) or nearest player (co-op), blends in knockback velocity, and uses Physics.OverlapSphere to push away from adjacent zombies. Triggers game-over when distance from player drops below killDistance.`,
        code: `using UnityEngine;
#if MULTI_BUILD
using Mirror;
#endif

public class ZombieWalker : MonoBehaviour
{
    public float speed = 0.5f;
    private Transform cam;
    private Rigidbody rb;

    public float killDistance = 5f;
    public float fallThresholdY = -10f;
    private bool gameOverTriggered = false;
    private Vector3 spawnPosition;

    [Header("Separation")]
    public float separationRadius = 1.5f;
    public float separationStrength = 1.5f;
    public LayerMask separationMask;

    [Header("Knockback")]
    public float knockbackDecay = 8f;
    private Vector3 knockbackVelocity;

    // Walking overwrites the rigidbody velocity every physics step, so knockback is blended in here
    public void Knockback(Vector3 velocity)
    {
        if (!enabled) return; // rising or dead
        velocity.y = 0f;
        knockbackVelocity = velocity;
    }

    void Start()
    {
        cam = Camera.main?.transform;
        rb = GetComponent<Rigidbody>();
        rb.freezeRotation = true;
        spawnPosition = transform.position;

#if MULTI_BUILD
        // Clients let NetworkTransform drive position; physics would fight it
        if (NetworkClient.active && !NetworkServer.active)
            rb.isKinematic = true;
#endif
    }

    Transform GetNearestPlayer()
    {
        var allCams = Camera.allCameras;
        if (allCams.Length == 0) return cam;
        Transform nearest = null;
        float bestDist = float.MaxValue;
        foreach (var c in allCams)
        {
            float d = Vector3.Distance(transform.position, c.transform.position);
            if (d < bestDist) { bestDist = d; nearest = c.transform; }
        }
        return nearest;
    }

    void FixedUpdate()
    {
#if MULTI_BUILD
        // In multiplayer the host drives movement; clients just receive position via NetworkTransform
        if (NetworkClient.active && !NetworkServer.active) return;
#endif

        if (gameOverTriggered) return;

        if (transform.position.y < fallThresholdY)
        {
            rb.linearVelocity = Vector3.zero;
            transform.position = spawnPosition;
            return;
        }

        if (cam == null) cam = Camera.main?.transform;
#if MULTI_BUILD
        Transform target = NetworkServer.active ? GetNearestPlayer() : cam;
#else
        Transform target = cam;
#endif
        Vector3 camPos = target != null ? target.position : transform.position + Vector3.forward;
        camPos.y = transform.position.y;

        Vector3 dir = (camPos - transform.position).normalized;

        // Separation: push away from nearby zombies
        Collider[] nearby = Physics.OverlapSphere(transform.position, separationRadius, separationMask);
        Vector3 separation = Vector3.zero;
        foreach (var col in nearby)
        {
            if (col.gameObject == gameObject) continue;
            if (col.GetComponentInParent<ZombieWalker>() == null) continue;
            Vector3 away = transform.position - col.transform.position;
            away.y = 0f;
            if (away.magnitude > 0.01f)
                separation += away.normalized * (1f - away.magnitude / separationRadius);
        }
        dir = (dir + separation * separationStrength).normalized;

        // Move horizontally, preserve Y velocity so gravity still applies
        rb.linearVelocity = new Vector3(dir.x * speed + knockbackVelocity.x, rb.linearVelocity.y, dir.z * speed + 
      knockbackVelocity.z);
        knockbackVelocity = Vector3.Lerp(knockbackVelocity, Vector3.zero, knockbackDecay * Time.fixedDeltaTime);

        // Face the player
        rb.MoveRotation(Quaternion.LookRotation(dir));

        float dist = Vector3.Distance(transform.position, target != null ? target.position : transform.position);
        if (dist <= killDistance * 2f) Narrator.Say("close");
        if (dist <= killDistance)
        {
            gameOverTriggered = true;
#if MULTI_BUILD
            if (MultiGameManager.Instance != null)
                MultiGameManager.Instance.EndGame(false);
            else
#endif
                GameManager.Instance.EndGame(false);
        }
    }
}`,
      },
      {
        id: "Scripts__ZombieHelmet",
        path: "Scripts\\ZombieHelmet.cs",
        name: "ZombieHelmet.cs",
        description: `Multi-hit helmet system. Randomly assigns durability (min/max range) on start. Each hit decrements durability; at zero the helmet pops off as a physics prop with sound. CapDurability(int max) is called by the armor-pierce skill to limit how tough helmets can be.`,
        code: `using UnityEngine;

// Attach to the helmet child GameObject on a zombie.
// Requires a Collider on the same GameObject (set to trigger = false).
// The helmet absorbs headshot damage until it breaks, then flies off.
public class ZombieHelmet : MonoBehaviour
{
    [Tooltip("Min hits required to knock the helmet off")]
    public int minDurability = 1;
    [Tooltip("Max hits required to knock the helmet off")]
    public int maxDurability = 3;

    [Tooltip("Force applied when the helmet pops off")]
    public float popForce = 4f;

    [Tooltip("Random torque applied on pop")]
    public float popSpin = 6f;

    [Tooltip("Seconds before the fallen helmet is destroyed")]
    public float destroyDelay = 4f;

    [Header("Prop")]
    [Tooltip("A non-skinned helmet mesh to spawn when the helmet pops off")]
    public GameObject helmetPropPrefab;

    [Header("Audio")]
    public AudioClip hitSound;
    public AudioClip popSound;
    [Range(0f, 1f)] public float hitVolume = 0.8f;
    [Range(0f, 1f)] public float popVolume = 1f;
    [Range(0f, 0.5f)] public float pitchVariation = 0.15f;
    public UnityEngine.Audio.AudioMixerGroup sfxGroup;

    private int hitsRemaining;
    private bool isOff = false;
    private AudioSource audioSource;

    void Awake()
    {
        hitsRemaining = Random.Range(minDurability, maxDurability + 1);
        audioSource = gameObject.AddComponent<AudioSource>();
        audioSource.spatialBlend = 1f;
        audioSource.playOnAwake = false;
        if (sfxGroup != null)
            audioSource.outputAudioMixerGroup = sfxGroup;
    }

    // Returns true if the helmet absorbed the hit (caller should skip normal headshot logic).
    // Returns false if the helmet is already gone.
    public bool AbsorbHit()
    {
        if (isOff) return false;

        hitsRemaining--;

        if (hitsRemaining <= 0)
            PopOff();
        else
            PlaySound(hitSound, hitVolume);

        return true;
    }

    public bool IsOn => !isOff;

    // Co-op: the host decides when the helmet comes off and tells every machine
    public void ForcePop() { if (!isOff) PopOff(); }
    public void PlayHitSound() => PlaySound(hitSound, hitVolume);

    public void CapDurability(int max)
    {
        if (hitsRemaining > max) hitsRemaining = max;
    }

    void PlaySound(AudioClip clip, float volume)
    {
        if (clip == null) return;
        audioSource.pitch = 1f + Random.Range(-pitchVariation, pitchVariation);
        audioSource.PlayOneShot(clip, volume);
    }

    void PopOff()
    {
        isOff = true;

        PlaySound(popSound, popVolume);

        if (helmetPropPrefab != null)
        {
            // Spawn a non-skinned prop at the helmet's current world position/rotation
            var prop = Instantiate(helmetPropPrefab, transform.position, transform.rotation);
            Rigidbody rb = prop.GetComponent<Rigidbody>();
            if (rb == null) rb = prop.AddComponent<Rigidbody>();
            rb.AddForce(
                (Vector3.up + Random.insideUnitSphere * 0.5f).normalized * popForce,
                ForceMode.Impulse
            );
            rb.AddTorque(Random.insideUnitSphere * popSpin, ForceMode.Impulse);
            Destroy(prop, destroyDelay);
        }

        // Hide the skinned helmet mesh
        var renderer = GetComponentInChildren<Renderer>();
        if (renderer != null) renderer.enabled = false;

        // Disable the collider so it no longer blocks shots
        var col = GetComponent<Collider>();
        if (col != null) col.enabled = false;
    }
}`,
      },
      {
        id: "Scripts__ZombieSpawner",
        path: "Scripts\\ZombieSpawner.cs",
        name: "ZombieSpawner.cs",
        description: `Instantiates zombie prefabs from a pool, alternating between registered ZombieSpawnZones. Subscribes to each zombie's onDeath callback to decrement ZombieManager's active count.`,
        code: `using UnityEngine;
using System.Collections;
using System.Collections.Generic;

public class ZombieSpawner : MonoBehaviour
{
    public int ActiveZombieCount { get; set; }

    public List<GameObject> activeZombies = new();

    public ZombieSpawnZone[] spawnZones;
    public GameObject[] zombiePrefabs;
    public float spawnYOffset = 0f;
    private int lastZoneIndex = -1;

    public GameObject SpawnZombie(GameObject prefabOverride = null)
    {
        bool noPrefab = prefabOverride == null && (zombiePrefabs == null || zombiePrefabs.Length == 0);
        if (noPrefab || spawnZones == null || spawnZones.Length == 0)
        {
            Debug.LogError("ZombieSpawner: assign at least one zombie prefab and one spawn zone.", this);
            return null;
        }
        GameObject prefabToUse = prefabOverride != null ? prefabOverride : zombiePrefabs[Random.Range(0, zombiePre
      fabs.Length)];
        int zoneIndex;
        if (spawnZones.Length > 1)
        {
            do { zoneIndex = Random.Range(0, spawnZones.Length); }
            while (zoneIndex == lastZoneIndex);
        }
        else zoneIndex = 0;
        lastZoneIndex = zoneIndex;
        ZombieSpawnZone zone = spawnZones[zoneIndex];
        Vector3 point = zone.GetRandomPoint();
        return DoSpawn(prefabToUse, point);
    }

    GameObject DoSpawn(GameObject prefab, Vector3 point)
    {
        GameObject z = Instantiate(prefab, point + Vector3.up * spawnYOffset, Quaternion.identity);
        activeZombies.Add(z);
        ActiveZombieCount++;

        if (z.TryGetComponent(out ZombieHealth zh))
        {
            zh.onDeath += () =>
            {
                // A zombie left over from before a restart is no longer in the list and must not count
                if (activeZombies.Remove(z) && ActiveZombieCount > 0) ActiveZombieCount--;
            };
        }

        return z;
    }

    public void ResetZombies()
    {
        foreach (var z in activeZombies)
            if (z != null) Destroy(z);

        activeZombies.Clear();
        ActiveZombieCount = 0;
    }
}`,
      },
      {
        id: "Scripts__ZombieSpawnZone",
        path: "Scripts\\ZombieSpawnZone.cs",
        name: "ZombieSpawnZone.cs",
        description: `Defines a spawn area (box or sphere volume). ZombieSpawner picks a random point inside the zone for each spawn, ensuring zombies don't all appear in the same spot.`,
        code: `using UnityEngine;

public class ZombieSpawnZone : MonoBehaviour
{
    void Awake()
    {
        BoxCollider box = GetComponent<BoxCollider>();
        if (box != null) box.isTrigger = true;
    }

    public Vector3 GetRandomPoint()
    {
        BoxCollider box = GetComponent<BoxCollider>();
        // Pick the point in the box's own space so a rotated zone stays inside its green gizmo
        float x = Random.Range(-box.size.x / 2f, box.size.x / 2f);
        float z = Random.Range(-box.size.z / 2f, box.size.z / 2f);

        return transform.TransformPoint(box.center + new Vector3(x, 0, z));
    }

    void OnDrawGizmos()
    {
        Gizmos.color = new Color(0f, 1f, 0f, 0.25f); // transparent green

        BoxCollider box = GetComponent<BoxCollider>();
        if (box == null) return;

        // Draw the box in world space
        Matrix4x4 oldMatrix = Gizmos.matrix;
        Gizmos.matrix = transform.localToWorldMatrix;

        Gizmos.DrawCube(box.center, box.size);
        Gizmos.color = Color.green;
        Gizmos.DrawWireCube(box.center, box.size);

        Gizmos.matrix = oldMatrix;
    }

}`,
      },
      {
        id: "Scripts__ZombieColorizer",
        path: "Scripts\\ZombieColorizer.cs",
        name: "ZombieColorizer.cs",
        description: `Randomises a zombie's material colour at spawn (hue/saturation variation) so large groups of identical models look more distinct without requiring separate prefabs.`,
        code: `using UnityEngine;

public class ZombieColorizer : MonoBehaviour
{
    [Header("Shirt Renderer")]
    public Renderer shirtRenderer;

    [Header("Color Range")]
    public Color minColor = new Color(0.2f, 0.2f, 0.2f);
    public Color maxColor = new Color(1f, 1f, 1f);

    void Start()
    {
        if (shirtRenderer == null)
        {
            Debug.LogWarning("ZombieColorizer: No shirtRenderer assigned.");
            return;
        }

        // Create a unique material instance
        Material mat = shirtRenderer.material;

        // Random color
        Color randomColor = new Color(
            Random.Range(minColor.r, maxColor.r),
            Random.Range(minColor.g, maxColor.g),
            Random.Range(minColor.b, maxColor.b)
        );

        mat.color = randomColor;
    }
}`,
      },
      {
        id: "Scripts__ZombieManager",
        path: "Scripts\\ZombieManager.cs",
        name: "ZombieManager.cs",
        description: `Tracks the global active-zombie count across all spawn zones so WaveManager knows when a wave is fully cleared without polling each spawner individually.`,
        code: `using System.Collections.Generic;
using UnityEngine;

public class ZombieManager : MonoBehaviour
{
    public static List<GameObject> activeZombies = new();
    



    public static void RegisterZombie(GameObject z)
    {
        activeZombies.Add(z);
    }

    public static void ResetAll()
    {
        foreach (var z in activeZombies)
        {
            if (z != null)
                Destroy(z);
        }

        
        activeZombies.Clear();
    }
}`,
      },
      {
        id: "Scripts__ZombieMoanAudio",
        path: "Scripts\\ZombieMoanAudio.cs",
        name: "ZombieMoanAudio.cs",
        description: `Plays randomised zombie moan/growl clips at random intervals while the zombie is alive, using an AudioSource with pitch variation to prevent repetitive audio.`,
        code: `using UnityEngine;
using UnityEngine.Audio;

public class ZombieMoanAudio : MonoBehaviour
{

    [SerializeField] private AudioMixerGroup sfxGroup; // drag MainMixer/SFX here

    public AudioClip moanClip;
    [Range(0f, 1f)] public float volume = 0.3f;
    public float minDelay = 3f;
    public float maxDelay = 8f;

    private AudioSource audioSource;
    private ZombieHealth health;

    void Start()
    {
        audioSource = gameObject.AddComponent<AudioSource>();
        audioSource.outputAudioMixerGroup = sfxGroup;
        audioSource.clip = moanClip;
        audioSource.spatialBlend = 1f;      // FULL 3D audio
        audioSource.playOnAwake = false;
        audioSource.rolloffMode = AudioRolloffMode.Linear;
        audioSource.minDistance = 5f;
        audioSource.maxDistance = 50f;
        audioSource.volume = volume;

        health = GetComponent<ZombieHealth>();

        StartCoroutine(MoanLoop());
    }

    private System.Collections.IEnumerator MoanLoop()
    {
        while (true)
        {
            if (health != null && health.isDead)
                yield break;

            float delay = Random.Range(minDelay, maxDelay);
            yield return new WaitForSeconds(delay);

            audioSource.pitch = Random.Range(0.95f, 1.05f); // subtle variation
            audioSource.PlayOneShot(moanClip);
        }
    }
}`,
      },
      {
        id: "Scripts__KillComboTracker",
        path: "Scripts\\KillComboTracker.cs",
        name: "KillComboTracker.cs",
        description: `Tracks a time-windowed kill chain (kills within a short interval = combo). Notifies ComboPopup of the current multiplier and feeds the bonus score calculation in GameManager.`,
        code: `using UnityEngine;

public class KillComboTracker : MonoBehaviour
{
    public static KillComboTracker Instance;

    public GameObject comboPopupPrefab;
    public float comboWindow = 2f;

    private int comboCount = 0;
    private float lastKillTime = -999f;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    public void RegisterKill(Vector3 position)
    {
        if (Time.time - lastKillTime > comboWindow)
            comboCount = 0;

        comboCount++;
        lastKillTime = Time.time;

        string label = GetComboLabel(comboCount);
        if (label != null)
            SpawnPopup(label, comboCount, position);
    }

    string GetComboLabel(int count) => count switch
    {
        2 => "Double Kill!",
        3 => "Triple Kill!",
        4 => "Quad Kill!",
        _ when count >= 5 => $"RAMPAGE x{count}!",
        _ => null
    };

    void SpawnPopup(string text, int count, Vector3 position)
    {
        if (comboPopupPrefab == null) return;
        Vector3 offset = new Vector3(Random.Range(-0.5f, 0.5f), 2.5f, Random.Range(-0.5f, 0.5f));
        GameObject obj = Instantiate(comboPopupPrefab, position + offset, Quaternion.identity);
        obj.GetComponent<ComboPopup>().Init(text, count);
    }

    public void ResetCombo() => comboCount = 0;
}`,
      },
      {
        id: "Scripts__KillStreakTracker",
        path: "Scripts\\KillStreakTracker.cs",
        name: "KillStreakTracker.cs",
        description: `Tracks a persistent kill streak reset only on taking damage. Triggers grenade drops at streak milestones and feeds the streak bonus in GameManager and Steam achievements.`,
        code: `using UnityEngine;

public class KillStreakTracker : MonoBehaviour
{
    public static KillStreakTracker Instance;

    public int CurrentStreak { get; private set; } = 0;
    public float DamageMultiplier { get; private set; } = 1f;

    private WavePopup wavePopup;

    private readonly (int threshold, float multiplier, string label)[] tiers =
    {
        (5,  1.25f, "5 Kill Streak! 1.25x"),
        (10, 1.5f,  "10 Kill Streak! 1.5x"),
        (20, 2.0f,  "20 Kill Streak! 2x"),
        (30, 2.5f, "30 Kill Streak! 2.5x"),
        (40, 3.0f, "40 Kill Streak! 3x"),
        (50, 3.5f, "50 Kill Streak! 3.5x"),

    };

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    void Start()
    {
        wavePopup = FindFirstObjectByType<WavePopup>();
    }

    public void RegisterKill()
    {
        CurrentStreak++;

        foreach (var (threshold, multiplier, label) in tiers)
        {
            if (CurrentStreak == threshold)
            {
                DamageMultiplier = multiplier;
                if (wavePopup != null) wavePopup.ShowMessage(label);
                Narrator.Say("streak");
                break;
            }
        }
    }

    public void RegisterMiss()
    {
        if (CurrentStreak == 0) return;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.killStreakPlusUnlocked) return;
        CurrentStreak = 0;
        DamageMultiplier = 1f;
    }

    public void Reset()
    {
        CurrentStreak = 0;
        DamageMultiplier = 1f;
    }
}`,
      },
      {
        id: "Scripts__Hitbox",
        path: "Scripts\\Hitbox.cs",
        name: "Hitbox.cs",
        description: `Generic hitbox component attached to zombie body parts. Stores a damage multiplier (e.g. 1.0× body, 3.0× head) and a reference to the parent ZombieHealth for damage routing.`,
        code: `using UnityEngine;

public enum HitType { Body, Limb, Head }

public class Hitbox : MonoBehaviour
{
    public string bodyPart;
    public int damageMultiplier = 1;
    public HitType hitType = HitType.Body;

    private ZombieHealth _zombieHealth;
#if MULTI_BUILD
    private MultiZombieHealth _multiZombieHealth;
#endif

    void Start()
    {
        _zombieHealth      = GetComponentInParent<ZombieHealth>();
#if MULTI_BUILD
        _multiZombieHealth = GetComponentInParent<MultiZombieHealth>();
#endif
    }

    public int ApplyHit(int baseDamage)
    {
        int finalDamage = baseDamage * damageMultiplier;

#if MULTI_BUILD
        if (_multiZombieHealth != null && (Mirror.NetworkServer.active || Mirror.NetworkClient.active))
            _multiZombieHealth.CmdDealDamage(finalDamage, hitType == HitType.Head);
        else
#endif
        if (_zombieHealth != null)
            _zombieHealth.TakeDamage(finalDamage);

        return finalDamage;
    }
}`,
      },
      {
        id: "Scripts__Target",
        path: "Scripts\\Target.cs",
        name: "Target.cs",
        description: `Generic target component on breakable props or range-mode targets. Tracks hit points, plays hit animation, fires an OnDestroyed event that other systems (scoring, door unlocks) can subscribe to.`,
        code: `
using System.Collections.Generic;
using UnityEngine;

public class Target : MonoBehaviour
{
    private List<GameObject> decals = new List<GameObject>();

    bool isDead = false;

    public void OnHit()
    {
        if (isDead) return;
        isDead = true;

        if (GameManager.Instance != null) GameManager.Instance.RegisterHit();
        Destroy(gameObject);
    }


    public void RegisterDecal(GameObject decal)
    {
        decals.Add(decal);
    }

    void OnDestroy()
    {

        // Destroy all decals attached to this target
        foreach (var d in decals)
        {
            if (d != null)
                Destroy(d);
        }
    }
}`,
      },
    ],
  },
  {
    name: "Weapons",
    scripts: [
      {
        id: "Scripts__RaycastWeapon",
        path: "Scripts\\RaycastWeapon.cs",
        name: "RaycastWeapon.cs",
        description: `Main weapon implementation. FireSingleRay() casts a Physics.RaycastNonAlloc for pierce mode or a single raycast for normal fire. Handles: headshot multipliers, shotgun pellet spread, slug mode, Hardcore Aim spray and sway, breath-control pause, decal spawning via DecalFade, LineTracer bullets, helmet ricochet, burn and knockback for sniper/shotgun skills, and multiplayer ammo sync.`,
        code: `using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Audio;

public class RaycastWeapon : MonoBehaviour
{
    // Add this field at the top of the class
    private readonly RaycastHit[] _hitBuffer = new RaycastHit[64];

    [SerializeField] private AudioMixerGroup sfxGroup; // drag MainMixer/SFX here

    private AudioSource audioSource;

    public WeaponData data;
    public Camera cam;
    public Transform gunModel;

    [Header("Tracer")]
    public Transform tracerSpawnPoint;

    [Header("Brass Ejection")]
    public Transform ejectPort;

    int currentAmmo;
    bool isReloading = false;
    float nextFireTime;
    float lastFireTime = -999f;

    [Header("First-Shot Accuracy")]
    public float firstShotWindow = 0.4f;


private float lastBloodTime;
    public float bloodSpawnCooldown = 1f;
    private HeadshotSound headshotSound;
    private WavePopup wavePopup;

    public int CurrentAmmo => currentAmmo;

    [Header("Spray")]
    public float currentSpray = 0f;
    private float breathMultiplier = 1f;
    private float breathStamina = 1f;
    private float exhaustionTimer = 0f;
    private bool isExhausted = false;

    public float BreathStamina  => breathStamina;
    public bool  IsExhausted    => isExhausted;

    [Header("Recoil")]
    private float recoilAngle = 0f;

    [Header("Decals")]
    public Queue<GameObject> decalPool = new();

    private void Awake()
    {
        audioSource = gameObject.AddComponent<AudioSource>();
        audioSource.outputAudioMixerGroup = sfxGroup;
    }

    void Start()
    {
        ResetAmmo();
        
        wavePopup = Object.FindFirstObjectByType<WavePopup>();
    }

    void Update()
    {
        HandleSprayGrowth();
        HandleBreath();
        HandleRecoilRecovery();
        AimGunAtMouse();

    }

    void HandleBreath()
    {
        bool holding = PlayerInput.Instance != null ? PlayerInput.Instance.HoldBreath
                                                    : Input.GetKey(KeyCode.LeftShift) || Input.GetKey(KeyCode.Righ
      tShift);
        float effectiveBreathDuration = data.holdBreathDuration
            + (PlayerSkill.Instance != null ? PlayerSkill.Instance.BreathBonus : 0f);

        if (holding && breathStamina > 0f && !isExhausted)
        {
            // Actively holding breath ? steady aim, drain stamina
            breathStamina -= Time.deltaTime / effectiveBreathDuration;
            if (breathStamina <= 0f)
            {
                breathStamina = 0f;
                isExhausted = true;
                exhaustionTimer = data.holdBreathExhaustionDuration;
            }
            breathMultiplier = Mathf.MoveTowards(breathMultiplier, 0f, data.holdBreathSteadySpeed * Time.deltaTime
      );
        }
        else if (isExhausted)
        {
            // Exhausted ? aim is worse than normal, locked out until timer expires
            exhaustionTimer -= Time.deltaTime;
            breathStamina = Mathf.Min(breathStamina + data.holdBreathRecoverRate * Time.deltaTime, 1f);
            breathMultiplier = Mathf.MoveTowards(breathMultiplier, data.holdBreathExhaustionMultiplier, data.holdB
      reathSteadySpeed * Time.deltaTime);
            if (exhaustionTimer <= 0f)
                isExhausted = false;
        }
        else
        {
            // Normal recovery
            breathStamina = Mathf.Min(breathStamina + data.holdBreathRecoverRate * Time.deltaTime, 1f);
            breathMultiplier = Mathf.MoveTowards(breathMultiplier, 1f, data.holdBreathSteadySpeed * Time.deltaTime
      );
        }
    }

    bool IsPistol  => WeaponManager.Instance != null && data == WeaponManager.Instance.pistolData;
    bool IsSMG     => WeaponManager.Instance != null && data == WeaponManager.Instance.smgData;
    bool IsRifle   => WeaponManager.Instance != null && data == WeaponManager.Instance.rifleData;
    bool IsShotgun => WeaponManager.Instance != null && data == WeaponManager.Instance.shotgunData;
    bool IsSniper  => WeaponManager.Instance != null && data == WeaponManager.Instance.sniperData;

    public int EffectiveMagazineSize
    {
        get
        {
            if (data == null) return 0;
            var stm = SkillTreeManager.Instance;
            int size = data.magazineSize;
            if (stm != null && stm.extraAmmoUnlocked)
                size = Mathf.RoundToInt(size * stm.extraAmmoMultiplier);
            if (stm != null && stm.extendedMagUnlocked && IsPistol)
                size += stm.extendedMagBonus;
            if (stm != null && stm.smgDrumMagUnlocked && IsSMG)
                size += stm.smgDrumMagBonus;
            else if (stm != null && stm.smgExtendedMagUnlocked && IsSMG)
                size += stm.smgExtendedMagBonus;
            if (stm != null && stm.sniperExtendedMagUnlocked && IsSniper)
                size += stm.sniperExtendedMagBonus;
            return size;
        }
    }

    float EffectiveFireRate
    {
        get
        {
            if (data == null) return 0.1f;
            var stm = SkillTreeManager.Instance;
            float rate = data.fireRate;
            if (stm != null && stm.hairTriggerUnlocked && IsPistol)
                rate *= stm.hairTriggerMultiplier;
            if (stm != null && stm.rifleHeavyBarrelUnlocked && IsRifle)
                rate *= stm.rifleHeavyBarrelFireRateMult;
            return rate;
        }
    }

    float SkillDamageMult()
    {
        var stm = SkillTreeManager.Instance;
        if (stm == null) return 1f;
        float mult = 1f;
        if (stm.hollowPointUnlocked && IsPistol)       mult *= stm.hollowPointMultiplier;
        if (stm.rifleHeavyBarrelUnlocked && IsRifle)   mult *= stm.rifleHeavyBarrelDamageMult;
        if (stm.shotgunSlugsUnlocked && IsShotgun)     mult *= stm.shotgunSlugDamageMult;
        return mult;
    }

    public void ResetAmmo()
    {
        currentAmmo = EffectiveMagazineSize;
        isReloading = false;
    }

    public void Shoot()
    {
        if (Time.timeScale == 0f) return;

        if (isReloading)
            return;

        if (Time.time < nextFireTime)
            return;

        if (currentAmmo <= 0)
        {
            DryFire();
            if (!isReloading)
                Reload();
            return;
        }

        nextFireTime = Time.time + EffectiveFireRate;
        currentAmmo--;

        PlayFireSound();
        SpawnMuzzleFlash();
        if (GameManager.Instance != null)
            GameManager.Instance.shotsFired++;
#if MULTI_BUILD
        else if (MultiGameManager.Instance != null)
            MultiGameManager.Instance.shotsFired++;
#endif

        EjectBrass();

        if (GameManager.Instance != null && GameManager.Instance.settings.cameraShake)
        {
            recoilAngle += data.recoilPerShot;
            cam.transform.localRotation *= Quaternion.Euler(-data.recoilPerShot, 0f, 0f);
        }

        bool firstShot = (Time.time - lastFireTime) >= firstShotWindow;
        lastFireTime = Time.time;

        bool slugMode = SkillTreeManager.Instance != null && SkillTreeManager.Instance.shotgunSlugsUnlocked && IsS
      hotgun;
        int pelletsToFire = slugMode ? 1 : data.bulletsPerShot;

        bool hitScoreRegistered = false;
        bool anyHit = false;
        for (int i = 0; i < pelletsToFire; i++)
            anyHit |= FireSingleRay(firstShot, ref hitScoreRegistered, slugMode);

        // A shot is a miss only when every pellet missed
        if (!anyHit && KillStreakTracker.Instance != null)
            KillStreakTracker.Instance.RegisterMiss();

    }

    // Returns true if this ray hit a zombie (or a grenade)
    bool FireSingleRay(bool firstShot, ref bool hitScoreRegistered, bool slugMode = false)
    {
        bool hardcore = PlayerInput.Settings != null && PlayerInput.Settings.hardcoreAim;

        Vector3 start = cam.transform.position;

        Vector3 aimPos = PlayerInput.Instance != null ? PlayerInput.Instance.AimPosition : Input.mousePosition;
        SniperZoom sniper = cam.GetComponentInParent<SniperZoom>();
        bool scoped = sniper != null && sniper.IsScoped;
        float offsetX = scoped ? data.scopedAimOffsetX : data.aimOffsetX;
        float offsetY = scoped ? data.scopedAimOffsetY : data.aimOffsetY;
#if MULTI_BUILD
        // Co-op has its own aim offset on each weapon
        if (Mirror.NetworkClient.active)
        {
            offsetX = data.multiAimOffsetX;
            offsetY = data.multiAimOffsetY;
        }
#endif
        // The weapon's offset plus the player's own adjustment from the pause menu
        aimPos.x += (offsetX + AimCalibration.X) * Screen.width;
        aimPos.y += (offsetY + AimCalibration.Y) * Screen.height;
        Ray camRay = cam.ScreenPointToRay(aimPos);

        Vector3 dir = camRay.direction;

        // Per-pellet random spread for shotguns ? suppressed in slug mode
        if (!slugMode && data.bulletsPerShot > 1 && data.pelletSpreadAngle > 0f)
            dir = ApplyPelletSpread(dir, data.pelletSpreadAngle);

        if (hardcore && !firstShot)
            dir = AddSpray(dir, currentSpray);

        bool hitZombie = false;

        var stm2 = SkillTreeManager.Instance;
        float effectiveRange = (stm2 != null && stm2.shotgunSlugsUnlocked && IsShotgun) ? stm2.shotgunSlugRange : 
      data.range;

        if (TryShootGrenade(start, dir, effectiveRange)) return true;

        bool pierce = data.canPierce
            || (PowerUpManager.Instance != null && PowerUpManager.Instance.DoubleDamageActive)
            || (stm2 != null && stm2.rifleAPRoundsUnlocked && IsRifle);
        if (pierce)
        {
            int hitCount = Physics.RaycastNonAlloc(start, dir, _hitBuffer, effectiveRange);
            System.Array.Sort(_hitBuffer, 0, hitCount, Comparer<RaycastHit>.Create((a, b) => a.distance.CompareTo(
      b.distance)));

            int killsBefore = GameManager.Instance != null ? GameManager.Instance.zombiesKilled : 0;
            for (int i = 0; i < hitCount; i++)
                if (ProcessHit(_hitBuffer[i], ref hitScoreRegistered, dir)) hitZombie = true;

            if (GameManager.Instance != null)
            {
                int multiKills = GameManager.Instance.zombiesKilled - killsBefore;
                if (multiKills >= 2)
                    GameManager.Instance.RegisterMultiKillBonus(multiKills);
            }

            if (hitCount > 0)
            {
                AimGunAtTracer(_hitBuffer[hitCount - 1].point);
                SpawnTracer(_hitBuffer[hitCount - 1].point);
            }
        }
        else
        {
            if (Physics.Raycast(start, dir, out RaycastHit hit, effectiveRange))
            {
                hitZombie = ProcessHit(hit, ref hitScoreRegistered, dir);
                // Armor pierce tier 3: if bullet hit a helmet, cast again from that point
                if (!hitZombie && SkillTreeManager.Instance != null && SkillTreeManager.Instance.armorPierceTier >
      = 3
                    && hit.collider.GetComponent<ZombieHelmet>() != null)
                {
                    // Look at everything behind the helmet, nearest first. Parts of the same zombie
                    // that aren't hitboxes (the helmet itself, its body collider) must not stop
                    // the bullet before it reaches the head.
                    float remaining = effectiveRange - hit.distance;
                    var helmetOwner = hit.collider.GetComponentInParent<ZombieHealth>();
                    // Start a hair in front of the helmet, not inside it: if the head hitbox sits tight
                    // against the helmet, a ray that starts past the surface begins inside the head
                    // and misses it completely. The helmet itself is skipped below.
                    int behind = remaining > 0f ? Physics.RaycastNonAlloc(hit.point - dir * 0.02f, dir, _hitBuffer
      , remaining + 0.02f) : 0;
                    System.Array.Sort(_hitBuffer, 0, behind, Comparer<RaycastHit>.Create((a, b) => a.distance.Comp
      areTo(b.distance)));
                    for (int i = 0; i < behind; i++)
                    {
                        Collider c = _hitBuffer[i].collider;
                        if (c == hit.collider) continue;
                        if (helmetOwner != null && c.GetComponent<Hitbox>() == null
                            && c.GetComponentInParent<ZombieHealth>() == helmetOwner) continue;
                        hitZombie = ProcessHit(_hitBuffer[i], ref hitScoreRegistered, dir);
                        break;
                    }
                }
                AimGunAtTracer(hit.point);
                SpawnTracer(hit.point);
                SpawnDecal(hit);
            }
        }

        return hitZombie;
    }
    // Counts a hit toward accuracy: solo on GameManager, multiplayer on this player's own tally
    static void CountHit()
    {
        if (GameManager.Instance != null) { GameManager.Instance.RegisterHit(); return; }
#if MULTI_BUILD
        if (MultiGameManager.Instance != null) MultiGameManager.Instance.targetsHit++;
#endif
    }

    bool ProcessHit(RaycastHit hit, ref bool hitScoreRegistered, Vector3 shotDir = default)
    {
        bool isHeadshot = hit.collider.GetComponent<HeadshotMarker>() != null;
        bool hitSomething = false;

        // Thrown grenade: shooting it detonates it early
        Grenade grenade = hit.collider.GetComponentInParent<Grenade>();
        if (grenade != null) { grenade.OnShot(); CountHit(); return true; }

        // Grenade crate pickup
        GrenadeCrate crate = hit.collider.GetComponent<GrenadeCrate>();
        if (crate != null) { crate.OnShot(); CountHit(); return true; }

        // Double damage crate
        DoubleDamageCrate ddCrate = hit.collider.GetComponentInParent<DoubleDamageCrate>();
        if (ddCrate != null) { ddCrate.OnShot(); CountHit(); return true; }

        DoublePointsCrate dpCrate = hit.collider.GetComponentInParent<DoublePointsCrate>();
        if (dpCrate != null) { dpCrate.OnShot(); CountHit(); return true; }

        // UFO
        UFOHealth ufoHealth = hit.collider.GetComponentInParent<UFOHealth>();
        if (ufoHealth != null)
        {
            float streakMult = KillStreakTracker.Instance != null ? KillStreakTracker.Instance.DamageMultiplier : 
      1f;
            int dmg = Mathf.RoundToInt(Random.Range(data.minDamage, data.maxDamage) * streakMult * SkillDamageMult
      ());
            ufoHealth.TakeDamage(dmg, hit.point);
            CountHit(); // UFO shots are neutral to accuracy
            return true;
        }

        // Check if we hit the helmet collider directly (it sits in front of the head hitbox)
        int pierceTier = SkillTreeManager.Instance != null ? SkillTreeManager.Instance.armorPierceTier : 0;
        ZombieHelmet helmet = hit.collider.GetComponent<ZombieHelmet>();
        if (helmet != null && helmet.IsOn)
        {
            bool popped = false;
            bool helmetHandled = false;
#if MULTI_BUILD
            // Co-op: the host keeps the one true helmet count, so it pops for both players at once
            var helmetOwnerNet = helmet.GetComponentInParent<MultiZombieHealth>();
            if (helmetOwnerNet != null && Mirror.NetworkClient.active)
            {
                helmetOwnerNet.CmdHelmetHit(pierceTier >= 1 ? 3 - pierceTier : -1);
                if (!Mirror.NetworkServer.active) helmet.PlayHitSound(); // the host's copy plays its own
                helmetHandled = true;
            }
#endif
            if (!helmetHandled)
            {
                if (pierceTier >= 1) helmet.CapDurability(3 - pierceTier);
                bool wasOn = helmet.IsOn;
                helmet.AbsorbHit();
                popped = wasOn && !helmet.IsOn;
            }

            float streakMult = KillStreakTracker.Instance != null ? KillStreakTracker.Instance.DamageMultiplier : 
      1f;
            int dmg = Mathf.RoundToInt(Random.Range(data.minDamage, data.maxDamage) * streakMult);
            if (DamageNumberSpawner.Instance != null)
                DamageNumberSpawner.Instance.Spawn(dmg, hit.point, false);
            if (UIManager.Instance != null)
                UIManager.Instance.ShowHelmetHit();
            else if (HUDManager.Instance != null)
                HUDManager.Instance.ShowHelmetHit();
            Narrator.Say("helmet");
            if (!hitScoreRegistered)
            {
                CountHit();
                hitScoreRegistered = true;
            }
            if (GameManager.Instance != null) GameManager.Instance.RegisterHelmetScore(popped);

            // Tier 3: bullet punches through ? return false so follow-up raycast hits the head
            if (pierceTier >= 3) return false;

            if (!_ricocheting && Random.value < helmetRicochetChance)
                Ricochet(hit, shotDir, ref hitScoreRegistered);
            return true;
        }

        if (hit.collider.TryGetComponent<Hitbox>(out var hitbox))
        {
            var zh = hit.collider.GetComponentInParent<ZombieHealth>();
#if MULTI_BUILD
            var mzh = hit.collider.GetComponentInParent<MultiZombieHealth>();
            bool isDead = mzh != null ? mzh.isDead : (zh != null && zh.isDead);
#else
            bool isDead = zh != null && zh.isDead;
#endif
            if (isDead) return false;
            if (zh != null) zh.lastHitWasHeadshot = isHeadshot;

            if (Time.time - lastBloodTime > bloodSpawnCooldown)
            {
                if (BloodFXSpawner.Instance != null)
                    BloodFXSpawner.Instance.SpawnBlood(hit.point, hit.normal, hit.collider.transform);
                lastBloodTime = Time.time;
            }

            float streakMult = KillStreakTracker.Instance != null ? KillStreakTracker.Instance.DamageMultiplier : 
      1f;
            float ddMult = PowerUpManager.Instance != null && PowerUpManager.Instance.DoubleDamageActive ? PowerUp
      Manager.Instance.doubleDamageMultiplier : 1f;
            var _stm = SkillTreeManager.Instance;
            int dmg = Mathf.RoundToInt(Random.Range(data.minDamage, data.maxDamage) * streakMult * ddMult * SkillD
      amageMult());
            int finalDmg = hitbox.ApplyHit(dmg);

            if (_stm != null && _stm.sniperIncendiaryUnlocked && IsSniper)
            {
                var zh2 = hit.collider.GetComponentInParent<ZombieHealth>();
                if (zh2 != null) zh2.ApplyBurn(_stm.incendiaryDPS, _stm.incendiaryDuration);
            }

            if (_stm != null && _stm.shotgunSlugsUnlocked && IsShotgun)
            {
                var zh3 = hit.collider.GetComponentInParent<ZombieHealth>();
                if (zh3 != null) zh3.ApplyKnockback(shotDir, _stm.shotgunSlugKnockback);
            }

            if (DamageNumberSpawner.Instance != null)
                DamageNumberSpawner.Instance.Spawn(finalDmg, hit.point, isHeadshot);

            if (!hitScoreRegistered)
            {
#if MULTI_BUILD
                if (MultiGameManager.Instance != null)
                {
                    MultiGameManager.Instance.targetsHit++;
                    // Same points per hit as solo, added to the shared score
                    HitType mht = isHeadshot ? HitType.Head : hitbox.hitType;
                    MultiGameManager.Instance.CmdAddScore(MultiGameManager.Instance.HitPoints(mht));
                }
                else
#endif
                if (GameManager.Instance != null)
                {
                    GameManager.Instance.RegisterHit();
                    HitType ht = isHeadshot ? HitType.Head : hitbox.hitType;
                    GameManager.Instance.RegisterHitScore(ht);
                }
                hitScoreRegistered = true;
            }
            hitSomething = true;
        }
        if (isHeadshot)
        {
            var zh = hit.collider.GetComponentInParent<ZombieHealth>();
            if (zh != null && zh.isDead)
            {
                headshotSound = hit.collider.GetComponentInParent<HeadshotSound>();
                if (headshotSound != null)
                    headshotSound.PlayHeadshot();
            }
        }

        if (!_ricocheting) SpawnDecal(hit); // a ricochet leaves no bullet hole
        return hitSomething;
    }


    // Near-miss assist: a bullet passing within a grenade's shootAssistRadius detonates it
    bool TryShootGrenade(Vector3 start, Vector3 dir, float range)
    {
        Grenade best = null;
        float bestDist = float.MaxValue;
        foreach (var g in Grenade.Live)
        {
            if (g == null || !g.CanBeShot) continue;
            Vector3 to = g.transform.position - start;
            float along = Vector3.Dot(to, dir);
            if (along <= 0f || along > range || along >= bestDist) continue;
            if ((to - dir * along).magnitude > g.shootAssistRadius) continue;
            best = g;
            bestDist = along;
        }
        if (best == null) return false;

        // Anything solid in front of the grenade takes the bullet instead
        float clearDist = bestDist - best.shootAssistRadius;
        if (clearDist > 0f && Physics.Raycast(start, dir, out RaycastHit block, clearDist)
            && block.collider.GetComponentInParent<Grenade>() != best)
            return false;

        best.OnShot();
        CountHit();
        Vector3 end = start + dir * bestDist; // along the real shot line, not pulled onto the grenade
        AimGunAtTracer(end);
        SpawnTracer(end);
        return true;
    }

    [Header("Helmet Ricochet")]
    [Range(0f, 1f)] public float helmetRicochetChance = 0.25f;
    public float ricochetRange = 40f;
    public float ricochetScatterAngle = 15f;
    public AudioClip ricochetSound;
    [Range(0f, 1f)] public float ricochetVolume = 0.7f;
    private bool _ricocheting;

    void Ricochet(RaycastHit helmetHit, Vector3 shotDir, ref bool hitScoreRegistered)
    {
        Vector3 dir = Vector3.Reflect(shotDir, helmetHit.normal);
        dir = Quaternion.AngleAxis(Random.Range(-ricochetScatterAngle, ricochetScatterAngle), Vector3.up) * dir;

        // Never bounce back at the shooter: a head-on helmet hit used to send the tracer
        // straight into the camera. Anything heading back is turned into a glancing
        // deflection that carries on away from the player.
        const float MinForward = 0.3f;
        float forward = Vector3.Dot(dir, shotDir);
        if (forward < MinForward)
        {
            Vector3 sideways = dir - shotDir * forward;
            if (sideways.sqrMagnitude < 0.0001f)
            {
                // Bounced exactly back along the shot: pick a side
                sideways = Vector3.Cross(shotDir, Vector3.up);
                if (sideways.sqrMagnitude < 0.0001f) sideways = Vector3.right;
                if (Random.value < 0.5f) sideways = -sideways;
            }
            sideways.Normalize();
            dir = (sideways * Mathf.Sqrt(1f - MinForward * MinForward) + shotDir * MinForward).normalized;
        }

        Vector3 origin = helmetHit.point + dir * 0.05f;

        if (ricochetSound != null)
            audioSource.PlayOneShot(ricochetSound, ricochetVolume);

        if (Physics.Raycast(origin, dir, out RaycastHit hit2, ricochetRange))
        {
            SpawnTracer(hit2.point, helmetHit.point);
            _ricocheting = true; // a ricochet can't ricochet again
            ProcessHit(hit2, ref hitScoreRegistered, dir);
            _ricocheting = false;
        }
        else
        {
            SpawnTracer(origin + dir * ricochetRange, helmetHit.point);
        }
    }

    void AimGunAtMouse()
    {
        Vector3 aimPos = PlayerInput.Instance != null ? PlayerInput.Instance.AimPosition : Input.mousePosition;
        Ray camRay = cam.ScreenPointToRay(aimPos);

        Vector3 targetPoint = Physics.Raycast(camRay, out RaycastHit hit, data.range)
            ? hit.point
            : camRay.origin + camRay.direction * data.range;

        Vector3 start = tracerSpawnPoint != null ? tracerSpawnPoint.position : gunModel.position;
        // Spray only turns the gun when it also turns the shot (Hardcore Aim), so the gun
        // always points where the bullet goes
        bool sprayOn = PlayerInput.Settings != null && PlayerInput.Settings.hardcoreAim;
        Vector3 dir = (targetPoint - start).normalized;
        if (sprayOn) dir = AddSpray(dir, currentSpray);

        gunModel.rotation = Quaternion.LookRotation(dir) * Quaternion.Euler(data.modelRotationOffset);
    }

    void AimGunAtTracer(Vector3 hitPoint)
    {
        Vector3 dir = (hitPoint - gunModel.position).normalized;
        gunModel.rotation = Quaternion.LookRotation(dir, Vector3.up) * Quaternion.Euler(data.modelRotationOffset);
    }

    void HandleSprayGrowth()
    {
        bool fireHeld = PlayerInput.Instance != null ? PlayerInput.Instance.FireSprayHeld : KeyBindings.Held(GameA
      ction.Fire);
        if (fireHeld)
            currentSpray += data.sprayIncreaseRate * Time.deltaTime;
        else
            currentSpray -= data.sprayRecoverRate * Time.deltaTime;

        currentSpray = Mathf.Clamp(currentSpray, data.baseSpray, data.maxSpray);
    }

    public Vector3 GetSprayDirection(Vector3 direction) => AddSpray(direction, currentSpray);

    // Random cone spread for each pellet ? used by shotguns, always active
    Vector3 ApplyPelletSpread(Vector3 direction, float spreadAngle)
    {
        float angle = Random.Range(0f, spreadAngle);
        float roll  = Random.Range(0f, 360f);
        Vector3 perp = Vector3.Cross(direction, cam.transform.up).normalized;
        return Quaternion.AngleAxis(roll, direction) * Quaternion.AngleAxis(angle, perp) * direction;
    }

    Vector3 AddSpray(Vector3 direction, float angle)
    {
        bool hardcore = PlayerInput.Settings != null && PlayerInput.Settings.hardcoreAim;
        if (!hardcore) return direction;

        float skillMult = PlayerSkill.Instance != null ? PlayerSkill.Instance.AimMultiplier : 1f;
        float idle = data.idleSwayAmplitude * breathMultiplier * skillMult;
        float spray = angle * breathMultiplier * skillMult;

        float x = Mathf.Sin(Time.time * data.idleSwayFreqX) * idle
                + Mathf.Sin(Time.time * data.sprayFreqX)    * spray;
        float y = Mathf.Sin(Time.time * data.idleSwayFreqY) * idle
                + Mathf.Sin(Time.time * data.sprayFreqY)    * spray;

        Quaternion rot = Quaternion.AngleAxis(x, cam.transform.right)
                       * Quaternion.AngleAxis(y, cam.transform.up);
        return rot * direction;
    }

    void HandleRecoilRecovery()
    {
        if (recoilAngle > 0f)
        {
            float recover = data.recoilRecoverSpeed * Time.deltaTime;
            recoilAngle -= recover;
            cam.transform.localRotation *= Quaternion.Euler(recover, 0f, 0f);
        }
    }

    [Header("Power-Up Tracers")]
    public GameObject doubleDamageTracerPrefab;

    // Raised for every tracer this machine's player fires
    public static event System.Action<Vector3, Vector3> TracerSpawned;

    // Draws a tracer fired by another player (multiplayer). Visual only: no hit, no damage.
    public void SpawnRemoteTracer(Vector3 start, Vector3 end)
    {
        if (data == null || data.tracerPrefab == null) return;
        GameObject t = Instantiate(data.tracerPrefab, start, Quaternion.identity);
        LineTracer tracer = t.GetComponent<LineTracer>();
        if (tracer != null) tracer.Init(start, end);
    }

    void SpawnTracer(Vector3 hitPoint, Vector3? from = null)
    {
        if (data.tracerPrefab == null) return;

        Vector3 start = from ?? (tracerSpawnPoint != null ? tracerSpawnPoint.position : cam.transform.position);
        GameObject t = Instantiate(data.tracerPrefab, start, Quaternion.identity);
        LineTracer tracer = t.GetComponent<LineTracer>();
        if (tracer != null) tracer.Init(start, hitPoint);
        TracerSpawned?.Invoke(start, hitPoint); // lets multiplayer show this tracer to the other player

        bool dd =PowerUpManager.Instance != null && PowerUpManager.Instance.DoubleDamageActive;
        if (dd)
        {
            LineRenderer lr = t.GetComponent<LineRenderer>();
            if (lr != null)
            {
                lr.startColor = Color.blue;
                lr.endColor = Color.blue;
                // A property block tints this tracer without creating a material copy that leaks
                var block = new MaterialPropertyBlock();
                lr.GetPropertyBlock(block);
                block.SetColor("_Color", Color.blue);
                block.SetColor("_BaseColor", Color.blue);
                block.SetColor("_EmissionColor", Color.blue);
                lr.SetPropertyBlock(block);
            }
        }
    }

    // Raised for every bullet hole this machine's player makes
    public static event System.Action<Vector3, Quaternion> DecalSpawned;

    // Draws a bullet hole made by another player (multiplayer). Visual only.
    public void SpawnRemoteDecal(Vector3 pos, Quaternion rot)
    {
        if (data == null || data.decalPrefab == null) return;

        GameObject decal = Instantiate(data.decalPrefab, pos, rot);
        AddDecalFade(decal);

        // Stick it to whatever is there, so a hole on a zombie or crate moves with it
        Collider nearest = null;
        float best = float.MaxValue;
        foreach (var c in Physics.OverlapSphere(pos, 0.2f, ~0, QueryTriggerInteraction.Ignore))
        {
            float d = (c.ClosestPoint(pos) - pos).sqrMagnitude;
            if (d < best) { best = d; nearest = c; }
        }
        if (nearest != null) decal.transform.SetParent(nearest.transform);

        decalPool.Enqueue(decal);
        if (decalPool.Count > data.maxDecals)
        {
            GameObject old = decalPool.Dequeue();
            if (old != null) Destroy(old);
        }
    }

    [Header("Bullet Holes")]
    public float decalLifetime = 4f;  // seconds a bullet hole stays fully visible
    public float decalFadeTime = 1f;  // seconds it then takes to fade out

    void AddDecalFade(GameObject decal)
    {
        var fade = decal.AddComponent<DecalFade>();
        fade.lifetime = decalLifetime;
        fade.fadeTime = decalFadeTime;
    }

    void SpawnDecal(RaycastHit hit)
    {
        if (hit.collider.CompareTag("Sky"))
            return;

        if (data.decalPrefab == null)
            return;

        Quaternion rot = Quaternion.LookRotation(-hit.normal);
        Vector3 pos = hit.point + hit.normal * data.decalOffset;

        GameObject decal = Instantiate(data.decalPrefab, pos, rot);
        decal.transform.SetParent(hit.collider.transform);
        AddDecalFade(decal);
        DecalSpawned?.Invoke(pos, rot); // lets multiplayer show this bullet hole to the other player

        decalPool.Enqueue(decal);

        if (decalPool.Count > data.maxDecals)
        {
            GameObject old = decalPool.Dequeue();
            if (old != null)
                Destroy(old);
        }
    }

    void EjectBrass()
    {
        if (data.brassPrefab == null || ejectPort == null)
            return;

        GameObject shell = Instantiate(data.brassPrefab, ejectPort.position, ejectPort.rotation);
        Rigidbody rb = shell.GetComponent<Rigidbody>();
        if (rb == null) return;

        rb.AddForce(ejectPort.right * data.ejectForce, ForceMode.Impulse);
        rb.AddTorque(Random.insideUnitSphere * data.ejectSpin, ForceMode.Impulse);
    }

    [Header("Weapon Audio")]
    [Range(0f, 1f)] public float fireVolume = 0.8f;
    [Range(0f, 1f)] public float reloadVolume = 0.5f;

    [Header("Power-Up Audio")]
    public float doubleDamagePitch = 1.4f;

    void PlayFireSound()
    {
        if (data.fireSound != null)
        {
            audioSource.clip = data.fireSound;
            audioSource.volume = fireVolume;
            bool dd = PowerUpManager.Instance != null && PowerUpManager.Instance.DoubleDamageActive;
            audioSource.pitch = dd ? doubleDamagePitch : 1f;
            audioSource.Play();
        }
    }

    void SpawnMuzzleFlash()
    {
        if (data.muzzleFlash == null || tracerSpawnPoint == null)
            return;

        Quaternion rot = tracerSpawnPoint.rotation * Quaternion.Euler(data.muzzleFlashRotationOffset);
        GameObject flash = Instantiate(data.muzzleFlash, tracerSpawnPoint.position, rot);
        flash.transform.SetParent(tracerSpawnPoint);
    }

    void DryFire()
    {
        Debug.Log("Click! (empty)");
    }

    public void Reload()
    {
        if (Time.timeScale == 0f || isReloading)
            return;

        if (currentAmmo == EffectiveMagazineSize)
            return;

        StartCoroutine(ReloadRoutine());
    }

    IEnumerator ReloadRoutine()
    {
        isReloading = true;

        float reloadTime = data.reloadTime;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.fastReloadUnlocked)
            reloadTime *= SkillTreeManager.Instance.fastReloadMultiplier;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.speedLoaderTier > 0)
            reloadTime *= 1f - (SkillTreeManager.Instance.speedLoaderTier * SkillTreeManager.Instance.speedLoaderR
      eduction);

        if (data.reloadSound != null)
        {
            audioSource.clip = data.reloadSound;
            audioSource.volume = reloadVolume;
            // pitch up to match shorter reload time
            audioSource.pitch = data.reloadTime > 0f ? data.reloadTime / reloadTime : 1f;
            audioSource.Play();
        }

        if (wavePopup != null && !wavePopup.IsVisible)
            wavePopup.ShowMessage("Reloading...");
        yield return new WaitForSeconds(reloadTime);
        currentAmmo = EffectiveMagazineSize;
        isReloading = false;
    }
    public void SetAmmo(int amount)
    {
        StopAllCoroutines();
        currentAmmo = amount;
        isReloading = false;
    }

    public void CancelReload()
    {
        StopAllCoroutines();
        isReloading = false;
    }


}`,
      },
      {
        id: "Scripts__WeaponManager",
        path: "Scripts\\WeaponManager.cs",
        name: "WeaponManager.cs",
        description: `Manages the 5-weapon loadout (pistol, SMG, rifle, sniper, shotgun). Handles CycleWeapon(direction) for scroll-wheel and bumper input. Saves/restores ammo per weapon across waves. Respects SkillTreeManager unlock flags and applies QuickDraw skill to reduce switch time.`,
        code: `using UnityEngine;

public class WeaponManager : MonoBehaviour
{
    public static WeaponManager Instance;

    public RaycastWeapon currentWeapon;
    private readonly System.Collections.Generic.Dictionary<WeaponData, int> savedAmmo = new();
    public WeaponData pistolData;
    public WeaponData rifleData;
    public WeaponData smgData;
    public WeaponData sniperData;
    public WeaponData shotgunData;

    [Header("Weapon Models")]
    public Transform pistolModel;
    public Transform rifleModel;
    public Transform smgModel;
    public Transform sniperModel;
    public Transform shotgunModel;

    public SniperZoom sniperZoom;

    void Awake()
    {
        Instance = this;
        ShowStartingModel();
    }

    // Show the model for the weapon the player starts with, whatever was left
    // switched on or off in the prefab.
    void ShowStartingModel()
    {
        if (currentWeapon == null || currentWeapon.data == null) return;
        WeaponData d = currentWeapon.data;
        Transform model = d == pistolData  ? pistolModel
                        : d == rifleData   ? rifleModel
                        : d == smgData     ? smgModel
                        : d == sniperData  ? sniperModel
                        : d == shotgunData ? shotgunModel
                        : null;
        if (model != null) ShowModel(model);
    }

    // Returns 0-based slot index for a WeaponData, or -1 if not found
    int SlotIndex(WeaponData d)
    {
        if (d == pistolData)  return 0;
        if (d == rifleData)   return 1;
        if (d == smgData)     return 2;
        if (d == sniperData)  return 3;
        if (d == shotgunData) return 4;
        return -1;
    }

    public void NotifyHUD()
    {
        if (HUDManager.Instance == null) return;
        int active = currentWeapon != null ? SlotIndex(currentWeapon.data) : -1;
        bool[] locked = new bool[5]
        {
            false,                    // pistol always unlocked
            !IsUnlocked(rifleData),
            !IsUnlocked(smgData),
            !IsUnlocked(sniperData),
            !IsUnlocked(shotgunData),
        };
        HUDManager.Instance.UpdateWeaponSlots(active, locked);
    }

    void Update()
    {
        if (currentWeapon == null)
            return;

        PlayerInput pi = PlayerInput.Instance;

        bool fireHeld   = pi != null ? pi.FireHeld   : KeyBindings.Held(GameAction.Fire);
        bool reloadDown = pi != null ? pi.ReloadPressed : KeyBindings.Down(GameAction.Reload);

        if (fireHeld)
            currentWeapon.Shoot();

        if (reloadDown)
            currentWeapon.Reload();

        bool canSwitch = Time.timeScale > 0f && (sniperZoom == null || !sniperZoom.IsScoped);

        // Holding a weapon that is no longer unlocked (the skills were reset, or a co-op
        // partner's borrowed weapon went away): drop back to the pistol. Without this the
        // player was left on it, and cycling did nothing because only one slot remained.
        if (canSwitch && pistolData != null && currentWeapon.data != pistolData && !IsUnlocked(currentWeapon.data)
      )
        {
            nextSwitchTime = 0f;
            EquipWeapon(pistolData);
        }

        if (canSwitch)
        {
            // ?? Keyboard: number keys ????????????????????????????????????????
            if (pi != null ? pi.Weapon1 : Input.GetKeyDown(KeyCode.Alpha1))
                EquipWeapon(pistolData);

            if (pi != null ? pi.Weapon2 : Input.GetKeyDown(KeyCode.Alpha2))
                EquipWeapon(rifleData);

            if (pi != null ? pi.Weapon3 : Input.GetKeyDown(KeyCode.Alpha3))
                EquipWeapon(smgData);

            if (pi != null ? pi.Weapon4 : Input.GetKeyDown(KeyCode.Alpha4))
                EquipWeapon(sniperData);

            if (pi != null ? pi.Weapon5 : Input.GetKeyDown(KeyCode.Alpha5))
                EquipWeapon(shotgunData);

            // ?? Controller: RB / LB to cycle  |  Mouse: scroll wheel ????????
            if ((pi != null && pi.WeaponNext) || Input.GetAxis("Mouse ScrollWheel") > 0f)
                CycleWeapon(+1);

            if ((pi != null && pi.WeaponPrev) || Input.GetAxis("Mouse ScrollWheel") < 0f)
                CycleWeapon(-1);
        }
    }

    void CycleWeapon(int direction)
    {
        var slots = new System.Collections.Generic.List<WeaponData>();
        if (pistolData  != null && IsUnlocked(pistolData))  slots.Add(pistolData);
        if (rifleData   != null && IsUnlocked(rifleData))   slots.Add(rifleData);
        if (smgData     != null && IsUnlocked(smgData))     slots.Add(smgData);
        if (sniperData  != null && IsUnlocked(sniperData))  slots.Add(sniperData);
        if (shotgunData != null && IsUnlocked(shotgunData)) slots.Add(shotgunData);

        if (slots.Count <= 1) return;

        int current = slots.IndexOf(currentWeapon.data);
        if (current == -1) current = 0;
        int next = ((current + direction) % slots.Count + slots.Count) % slots.Count;
        if (next == current) return;
        EquipWeapon(slots[next]);
    }

    // Skill reset: weapons that are locked again start full if they are ever unlocked again
    public void ForgetSavedAmmo() => savedAmmo.Clear();

    public void ResetAllWeapons()
    {
        savedAmmo.Clear();
        nextSwitchTime = 0f;
        if (currentWeapon != null)
            currentWeapon.ResetAmmo();
    }

    public bool IsUnlocked(WeaponData weapon)
    {
        if (SkillTreeManager.Instance == null) return true;
        if (weapon == pistolData)  return true;
        if (weapon == smgData)     return SkillTreeManager.Instance.smgUnlocked;
        if (weapon == rifleData)   return SkillTreeManager.Instance.rifleUnlocked;
        if (weapon == shotgunData) return SkillTreeManager.Instance.shotgunUnlocked;
        if (weapon == sniperData)  return SkillTreeManager.Instance.sniperUnlocked;
        return true;
    }

    [Header("Weapon Switch")]
    public float weaponSwitchTime = 0.4f;
    private float nextSwitchTime = 0f;

    public void EquipWeapon(WeaponData newWeapon)
    {
        if (currentWeapon == null) return;
        if (!IsUnlocked(newWeapon)) return;
        if (Time.time < nextSwitchTime) return;

        float switchDelay = weaponSwitchTime;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.quickDrawUnlocked)
            switchDelay *= SkillTreeManager.Instance.quickDrawMultiplier;
        nextSwitchTime = Time.time + switchDelay;

        // Save current ammo before switching
        savedAmmo[currentWeapon.data] = currentWeapon.CurrentAmmo;

        // Stop any in-progress reload
        currentWeapon.CancelReload();

        currentWeapon.data = newWeapon;

        // Restore ammo for the new weapon (default to full if first time)
        if (savedAmmo.TryGetValue(newWeapon, out int ammo))
            currentWeapon.SetAmmo(ammo);
        else
            currentWeapon.ResetAmmo();


        Transform newModel = null;

        if (newWeapon == pistolData)
        {
            newModel = pistolModel;
            ShowModel(pistolModel);
        }
        else if (newWeapon == rifleData)
        {
            newModel = rifleModel;
            ShowModel(rifleModel);
        }
        else if( newWeapon == smgData)
        {
            newModel = smgModel;
            ShowModel(smgModel);
        }
        else if (newWeapon == sniperData) 
        {
            newModel = sniperModel;
            ShowModel(sniperModel);
        }
        else if (newWeapon == shotgunData)
        {
            newModel = shotgunModel;
            ShowModel(shotgunModel);
        }

        if (newModel != null)
        {
            currentWeapon.gunModel = newModel;
            Transform muzzle = newModel.Find("Muzzle");
            currentWeapon.tracerSpawnPoint = muzzle != null ? muzzle : newModel;

            Transform ejectPort = newModel.Find("EjectPort");
            currentWeapon.ejectPort = ejectPort != null ? ejectPort : newModel;
        }

        NotifyHUD();
    }

    // Co-op: the other player's copy stands in the same spot as you, and its weapon
    // choice isn't sent over the network, so its gun must not be drawn on your screen.
    public void HideAllModels() => ShowModel(null);

    void ShowModel(Transform model)
    {
        if (pistolModel != null)
            pistolModel.gameObject.SetActive(false);
        if (rifleModel != null)
            rifleModel.gameObject.SetActive(false);
        if (smgModel != null)
            smgModel.gameObject.SetActive(false);
        if (sniperModel != null)
            sniperModel.gameObject.SetActive(false);
        if (shotgunModel != null)
            shotgunModel.gameObject.SetActive(false);

        if (model != null)
            model.gameObject.SetActive(true);
    }
}`,
      },
      {
        id: "Scripts__RaycastGun",
        path: "Scripts\\RaycastGun.cs",
        name: "RaycastGun.cs",
        description: `Older/simpler hitscan weapon script, mostly superseded by RaycastWeapon. Retained for compatibility with early-game or tutorial-level weapons that don't need the full feature set.`,
        code: `using System.Collections;
using System.Collections.Generic;
using UnityEngine;

public class RaycastGun : MonoBehaviour
{
    [Header("References")]
    public Camera cam;
    public Transform gunModel;
    public float groundHeight;

    [Header("Target Settings")]
    public GameObject targetPrefab;     // red sphere prefab
    public float spawnDistance = 20f;
    public float spawnRadius = 8f;
    public float spawnInterval = 1.5f;

    [Header("Brass Ejection")]
    public GameObject brassPrefab;
    public Transform ejectPort;
    public float ejectForce = 0.1f;
    public float ejectSpin = 200f;

    [Header("Gun Settings")]
    public float range = 200f;
    public Transform muzzle;
   
    
    [Header("Spray Settings")]
    public float baseSpray = 2f;
    public float maxSpray = 15f;
    public float sprayIncreaseRate = 10f;
    public float sprayRecoverRate = 8f;
    private float currentSpray = 0f;

    [Header("Fire Rate")]
    public float fireRate = 0.1f;
    private float nextFireTime = 0f;

    [Header("Recoil Settings")]
    public float recoilPerShot = 1.2f;
    public float recoilRecoverSpeed = 6f;
    private float recoilAngle = 0f;

    [Header("Decal Settings")]
    public GameObject decalPrefab;
    public float decalOffset = 0.01f;

    [Header("Tracer Settings")]
    public GameObject tracerPrefab;
    public Transform tracerSpawnPoint; // muzzle position

    public int maxDecals = 200;
    public Queue<GameObject> decalPool = new Queue<GameObject>();

    public int maxTargets = 200;
    public List<GameObject> activeTargets = new List<GameObject>();

    public float timedSpawnInterval = 1f;
    private float timer;

    public static RaycastGun Instance;
    void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this;
       
    }

    void Update()
    {
        timer += Time.deltaTime;

        if (timer >= timedSpawnInterval)
        {
            //SpawnTarget();
            timer = 0f;
        }
        AimGunAtMouse();
        HandleSprayGrowth();
        HandleRecoilRecovery();

        if (KeyBindings.Held(GameAction.Fire) && Time.time >= nextFireTime)
        {
            nextFireTime = Time.time + fireRate;
            Shoot();
        }
    }

    void AimGunAtTracer(Vector3 hitPoint)
    {
        Vector3 dir = (hitPoint - muzzle.position).normalized;

        // Rotate gun so forward matches tracer direction
        gunModel.rotation = Quaternion.LookRotation(dir, Vector3.up);
    }


    // ---------------- TARGET SPAWNING ----------------
    //void SpawnTarget()
    //{
    //    if (activeTargets.Count >= maxTargets)
    //        return;

    //    // Random offsets in camera space
    //    float horizontal = Random.Range(-spawnRadius, spawnRadius);
    //    float vertical = Random.Range(-spawnRadius, spawnRadius);

    //    // Build world-space offset using camera axes
    //    Vector3 offset =
    //        cam.transform.right * horizontal +   // left/right
    //        cam.transform.up * vertical;         // up/down

    //    // Final spawn position
    //    Vector3 spawnPos =
    //        cam.transform.position +
    //        cam.transform.forward * spawnDistance + // always in front
    //        offset;

    //    // Optional: prevent underground spawns
    //    spawnPos.y = Mathf.Max(spawnPos.y, groundHeight);

    //    GameObject t = Instantiate(targetPrefab, spawnPos, Quaternion.identity * Quaternion.Euler(0,0,-90));
    //    activeTargets.Add(t);
    //}





    // ---------------- AIMING ----------------
    void AimGunAtMouse()
    {
        Ray ray = cam.ScreenPointToRay(Input.mousePosition);

        if (Physics.Raycast(ray, out RaycastHit hit, range))
        {
            Vector3 aimDir = (hit.point - gunModel.position).normalized;
            gunModel.rotation = Quaternion.LookRotation(aimDir);
        }
        else
        {
            Vector3 farPoint = ray.origin + ray.direction * 100f;
            Vector3 aimDir = (farPoint - gunModel.position).normalized;
            gunModel.rotation = Quaternion.LookRotation(aimDir);
        }
    }

    // ---------------- SPRAY ----------------
    void HandleSprayGrowth()
    {
        if (KeyBindings.Held(GameAction.Fire))
            currentSpray += sprayIncreaseRate * Time.deltaTime;
        else
            currentSpray -= sprayRecoverRate * Time.deltaTime;

        currentSpray = Mathf.Clamp(currentSpray, baseSpray, maxSpray);
    }

    // ---------------- SHOOT ----------------
    void Shoot()
    {
        if (TryGetComponent(out GunshotSound gunshot)) gunshot.PlayGunshot();
        if (GameManager.Instance != null) GameManager.Instance.shotsFired++;
        EjectBrass();

        // Recoil kick
        recoilAngle += recoilPerShot;
        cam.transform.localRotation *= Quaternion.Euler(-recoilPerShot, 0f, 0f);

        Ray ray = cam.ScreenPointToRay(Input.mousePosition);
        Vector3 dir = AddSpray(ray.direction, currentSpray);

        if (Physics.Raycast(ray.origin, dir, out RaycastHit hit, range))
        {
        bool isHeadshot = hit.collider.GetComponent<HeadshotMarker>() != null;

            if (hit.collider.TryGetComponent<ZombieHealth>(out ZombieHealth z))
            {
                z.TakeDamage(Random.Range(20,60)); // or whatever damage your gun does
            }
            if (hit.collider.TryGetComponent<Hitbox>(out var hitbox))
            {
                var owner = hit.collider.GetComponentInParent<ZombieHealth>();
                if (owner == null || owner.isDead)
                {
                    return;
                }
                else 
                {
                    // Spawn blood at hit point
                    BloodFXSpawner.Instance.SpawnBlood(hit.point, hit.normal, hit.collider.transform);
                    hitbox.ApplyHit(Random.Range(20, 60));
                    if(isHeadshot)
                        FindAnyObjectByType<HeadshotSound>().PlayHeadshot();
                }   
            }

            // If it's a target, destroy it
            if (hit.collider.CompareTag("Target")) 
            {
                if (GameManager.Instance != null) GameManager.Instance.RegisterHit();
                Destroy(hit.collider.gameObject);
            }

            // Aim gun to match tracer direction
            AimGunAtTracer(hit.point);
            SpawnTracer(hit.point);
            SpawnDecal(hit);
            
        }
       

    }

    void SpawnTracer(Vector3 hitPoint)
    {
        Vector3 start = tracerSpawnPoint.position; // gun barrel
        Vector3 end = hitPoint;

        GameObject t = Instantiate(tracerPrefab, start, Quaternion.identity);
        t.GetComponent<LineTracer>().Init(start, end);
    }





    Vector3 AddSpray(Vector3 direction, float angle)
    {
        Quaternion randomRot = Quaternion.Euler(
            Random.Range(-angle, angle),
            Random.Range(-angle, angle),
            0f
        );

        return randomRot * direction;
    }

    // ---------------- RECOIL RECOVERY ----------------
    void HandleRecoilRecovery()
    {
        if (recoilAngle > 0f)
        {
            float recover = recoilRecoverSpeed * Time.deltaTime;
            recoilAngle -= recover;

            cam.transform.localRotation *= Quaternion.Euler(recover, 0f, 0f);
        }
    }

    // ---------------- DECALS ----------------
    void SpawnDecal(RaycastHit hit)
    {
        if (hit.collider.CompareTag("Sky"))
            return;

        Quaternion rot = Quaternion.LookRotation(-hit.normal);
        Vector3 pos = hit.point + hit.normal * decalOffset;

        GameObject decal = Instantiate(decalPrefab, pos, rot);
        decal.transform.SetParent(hit.collider.transform);

        // Add to pool
        decalPool.Enqueue(decal);

        // Remove oldest decal if over limit
        if (decalPool.Count > maxDecals)
        {
            GameObject old = decalPool.Dequeue();
            if (old != null)
                Destroy(old);
        }
    }

    void EjectBrass()
    {
        if (brassPrefab == null || ejectPort == null) return;

        GameObject shell = Instantiate(brassPrefab, ejectPort.position, ejectPort.rotation);

        Rigidbody rb = shell.GetComponent<Rigidbody>();

        // Kick outward
        rb.AddForce(ejectPort.right * ejectForce, ForceMode.Impulse);

        // Add random spin
        rb.AddTorque(
            Random.insideUnitSphere * ejectSpin,
            ForceMode.Impulse
        );
    }



}`,
      },
      {
        id: "Scripts__Grenade",
        path: "Scripts\\Grenade.cs",
        name: "Grenade.cs",
        description: `Physics grenade that arms after a short delay, then explodes with Physics.OverlapSphere to find zombies in radius, applying scaled damage + knockback. Spawns a visual explosion effect and cleans itself up.`,
        code: `using UnityEngine;

public class Grenade : MonoBehaviour
{
    [Header("Explosion")]
    public float fuseTime    = 3f;
    public float blastRadius = 6f;
    public int   damage      = 150;

    [Header("Visuals")]
    public GameObject explosionPrefab;
    public GameObject audioExplosion;
    [Range(0f, 1f)] public float explosionVolume = 0.5f;


    [Header("Shoot To Detonate")]
    public float armDelay = 0.2f; // can't be shot the instant it leaves the hand

    public float shootAssistRadius = 0.75f; // a bullet passing this close counts as a hit

    public static readonly System.Collections.Generic.List<Grenade> Live = new();

    private float _spawnTime;
    private bool  _shot;

    public bool CanBeShot => !visualOnly && !_shot && Time.time - _spawnTime >= armDelay;

    // ?? Co-op ????????????????????????????????????????????????????????????????
    // The thrower's grenade is the real one. The other player sees a copy that only
    // shows the flight and the blast: it does no damage and can't be shot.
    [HideInInspector] public int  throwId;
    [HideInInspector] public uint ownerId;
    [HideInInspector] public bool visualOnly;

    // Raised by the real grenade when it goes off: id, position, blast size
    public static event System.Action<int, Vector3, float> Exploded;

    public static Grenade FindCopy(uint owner, int id)
    {
        foreach (var g in Live)
            if (g != null && g.visualOnly && g.ownerId == owner && g.throwId == id) return g;
        return null;
    }

    // Called on the copy when the real grenade went off on the thrower's machine
    public void RemoteExplode(Vector3 position, float radiusScale)
    {
        CancelInvoke(nameof(Explode));
        transform.position = position;
        PlayEffects(radiusScale);
        Destroy(gameObject);
    }

    // Shows a blast where no copy exists any more (it was lost or already gone)
    public static void ShowBlast(Grenade prefab, Vector3 position, float radiusScale)
    {
        if (prefab == null) return;
        if (prefab.explosionPrefab != null)
        {
            var vfx = Instantiate(prefab.explosionPrefab, position, Quaternion.identity);
            vfx.transform.localScale *= radiusScale;
        }
        if (prefab.audioExplosion != null)
        {
            GameObject audioObj = Instantiate(prefab.audioExplosion, position, Quaternion.identity);
            var src = audioObj.GetComponent<AudioSource>();
            if (src != null)
            {
                src.volume = prefab.explosionVolume;
                Destroy(audioObj, src.clip != null ? src.clip.length : 3f);
            }
        }
    }

    void PlayEffects(float radiusScale)
    {
        if (explosionPrefab != null)
        {
            var vfx = Instantiate(explosionPrefab, transform.position, Quaternion.identity);
            vfx.transform.localScale *= radiusScale;
        }

        if (audioExplosion == null) return;
        GameObject audioObj = Instantiate(audioExplosion, transform.position, Quaternion.identity);
        var src = audioObj.GetComponent<AudioSource>();
        if (src == null || src.clip == null) { Destroy(audioObj, 5f); return; }
        src.volume = explosionVolume;
        Destroy(audioObj, src.clip.length);
    }

    void OnEnable()  => Live.Add(this);
    void OnDisable() => Live.Remove(this);

    void Start()
    {
        _spawnTime = Time.time;
        // A copy waits for the thrower's machine to say when; the longer fuse is only a fallback
        Invoke(nameof(Explode), visualOnly ? fuseTime + 1.5f : fuseTime);
    }

    public void OnShot()
    {
        if (visualOnly) return;
        if (_shot || Time.time - _spawnTime < armDelay) return;
        _shot = true;
        CancelInvoke(nameof(Explode));
        // Next frame, so the bullet that hit it finishes resolving first
        Invoke(nameof(Explode), 0f);
    }

    void Explode()
    {
        float effectiveRadius = blastRadius;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.grenadeRadiusTier > 0)
            effectiveRadius *= 1f + SkillTreeManager.Instance.grenadeRadiusTier * SkillTreeManager.Instance.grenad
      eRadiusPerTier;

        float radiusScale = effectiveRadius / blastRadius;
        PlayEffects(radiusScale);

        if (visualOnly)
        {
            Destroy(gameObject);
            return;
        }
        Exploded?.Invoke(throwId, transform.position, radiusScale);

        // No fixed-size buffer: every zombie has many hitbox colliders, so a crowd used to
        // overflow a 128-slot list and the zombies that didn't fit took no damage
        Collider[] hits = Physics.OverlapSphere(transform.position, effectiveRadius);
        int count = hits.Length;
        int effectiveDamage = damage;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.grenadeDamageTier > 0)
            effectiveDamage = Mathf.RoundToInt(damage * (1f + SkillTreeManager.Instance.grenadeDamageTier * SkillT
      reeManager.Instance.grenadeDamagePerTier));

        var damaged = new System.Collections.Generic.HashSet<ZombieHealth>();
        var damagedUfos = new System.Collections.Generic.HashSet<UFOHealth>();
        var pushed = new System.Collections.Generic.HashSet<Rigidbody>();
        int grenadeKills = 0;
        for (int i = 0; i < count; i++)
        {
            var rb = hits[i].attachedRigidbody;
            if (rb != null && !rb.isKinematic && pushed.Add(rb) && IsCrate(rb))
            {
                Vector3 away = rb.worldCenterOfMass - transform.position;
                float falloff = 1f - Mathf.Clamp01(away.magnitude / effectiveRadius);
                Vector3 push = (away.normalized * (1f - cratePushUpBias) + Vector3.up * cratePushUpBias).normalize
      d;
                rb.AddForce(push * cratePushSpeed * Mathf.Lerp(0.4f, 1f, falloff), ForceMode.VelocityChange);
                rb.AddTorque(Random.insideUnitSphere * cratePushSpeed * 0.5f, ForceMode.VelocityChange);
                continue;
            }

            var ufo = hits[i].GetComponentInParent<UFOHealth>();
            if (ufo != null)
            {
                if (damagedUfos.Add(ufo)) ufo.TakeDamage(effectiveDamage, ufo.transform.position);
                continue;
            }

            var zh = hits[i].GetComponentInParent<ZombieHealth>();
            if (zh == null || !damaged.Add(zh)) continue;
            bool wasDead = zh.isDead;
            zh.TakeDamage(effectiveDamage);
            if (!wasDead && zh.isDead) grenadeKills++;
        }
        // Solo only: in co-op the host decides deaths later and pays the multi-kill bonus itself
        if (GameManager.Instance != null)
        {
            if (grenadeKills >= 1) GameManager.Instance.RegisterGrenadeKill();
            if (grenadeKills >= 2) GameManager.Instance.RegisterMultiKillBonus(grenadeKills);
        }

        Destroy(gameObject);
    }

    [Header("Crate Push")]
    public float cratePushSpeed = 6f;
    [Range(0f, 1f)] public float cratePushUpBias = 0.6f; // mostly upward so crates hop instead of flying off

    static bool IsCrate(Rigidbody rb) =>
        rb.GetComponentInChildren<GrenadeCrate>() != null ||
        rb.GetComponentInChildren<DoubleDamageCrate>() != null ||
        rb.GetComponentInChildren<DoublePointsCrate>() != null;

    void OnDrawGizmosSelected()
    {
        Gizmos.color = Color.red;
        Gizmos.DrawWireSphere(transform.position, blastRadius);
    }
}`,
      },
      {
        id: "Scripts__GrenadeThrow",
        path: "Scripts\\GrenadeThrow.cs",
        name: "GrenadeThrow.cs",
        description: `Handles player grenade throwing: reads throw input, spawns and launches the Grenade prefab with a velocity based on aim direction and throw power, deducts from inventory, and plays throw animation.`,
        code: `using UnityEngine;

public class GrenadeThrow : MonoBehaviour
{
    [Header("References")]
    public GameObject grenadePrefab;
    public Transform  throwPoint;       // assign a child transform near the player's hand/camera

    [Header("Throw")]
    public float throwForce   = 15f;
    public float upwardAngle  = 15f;    // degrees upward tilt added to throw direction

    [Header("Stock")]
    public int  maxGrenades   = 3;
    public float cooldown     = 0.5f;   // minimum seconds between throws

    private int   _grenades;
    private float _cooldownTimer;
    private bool  _ltWasDown;

    int EffectiveMax => maxGrenades + (SkillTreeManager.Instance != null && SkillTreeManager.Instance.extraGrenade
      Unlocked ? SkillTreeManager.Instance.extraGrenadeAmount : 0);

    void Start() => _grenades = EffectiveMax;

    void Update()
    {
        if (_cooldownTimer > 0f)
            _cooldownTimer -= Time.deltaTime;

        PlayerInput pi = PlayerInput.Instance;
        // Own rising-edge for left trigger ? avoids missing it if we run before PlayerInput.Update()
        float lt = pi != null ? pi.LeftTrigger : Mathf.Max(0f, Input.GetAxisRaw("LeftTrigger"));
        bool ltPressed = lt > 0.15f && !_ltWasDown;
        _ltWasDown = lt > 0.15f;

        bool pressed = KeyBindings.Down(GameAction.Grenade) ||
                       Input.GetKeyDown(KeyCode.JoystickButton3) ||
                       ltPressed;

        if (pressed && Time.timeScale > 0f && _grenades > 0 && _cooldownTimer <= 0f)
            Throw();
    }

    void Throw()
    {
        if (grenadePrefab == null) return;

        Transform spawnAt = throwPoint != null ? throwPoint : transform;
        GameObject g = Instantiate(grenadePrefab, spawnAt.position, spawnAt.rotation);

        Vector3 dir = AimDirection();
        Vector3 velocity = dir * throwForce;
        Vector3 spin = Random.insideUnitSphere * 15f;
        if (g.TryGetComponent<Rigidbody>(out Rigidbody rb))
        {
            rb.AddForce(velocity, ForceMode.VelocityChange);
            rb.angularVelocity = spin;
        }

        int id = ++_nextThrowId;
        if (g.TryGetComponent<Grenade>(out Grenade grenade)) grenade.throwId = id;
        Thrown?.Invoke(id, spawnAt.position, spawnAt.rotation, velocity, spin);

        _grenades--;
        _cooldownTimer = cooldown;
    }

    // ?? Co-op: lets the other player see this throw ??????????????????????????
    private static int _nextThrowId;

    // id, position, rotation, velocity, spin
    public static event System.Action<int, Vector3, Quaternion, Vector3, Vector3> Thrown;

    // Creates the look-only copy of another player's grenade on this machine
    public void SpawnRemoteGrenade(uint owner, int id, Vector3 position, Quaternion rotation, Vector3 velocity, Ve
      ctor3 spin)
    {
        if (grenadePrefab == null) return;
        GameObject g = Instantiate(grenadePrefab, position, rotation);
        if (g.TryGetComponent<Grenade>(out Grenade grenade))
        {
            grenade.visualOnly = true;
            grenade.ownerId = owner;
            grenade.throwId = id;
        }
        if (g.TryGetComponent<Rigidbody>(out Rigidbody rb))
        {
            rb.AddForce(velocity, ForceMode.VelocityChange);
            rb.angularVelocity = spin;
        }
    }

    // The other player's grenade went off
    public void RemoteGrenadeExploded(uint owner, int id, Vector3 position, float radiusScale)
    {
        Grenade copy = Grenade.FindCopy(owner, id);
        if (copy != null) copy.RemoteExplode(position, radiusScale);
        else if (grenadePrefab != null) Grenade.ShowBlast(grenadePrefab.GetComponent<Grenade>(), position, radiusS
      cale);
    }

    Vector3 AimDirection()
    {
        Camera cam = Camera.main;
        if (cam == null) return transform.forward;

        PlayerInput pi = PlayerInput.Instance;
        Vector3 screenPos = pi != null ? pi.AimPosition : Input.mousePosition;

        Ray ray = cam.ScreenPointToRay(screenPos);
        Vector3 target = Physics.Raycast(ray, out RaycastHit hit, 100f)
            ? hit.point
            : ray.GetPoint(50f);

        Vector3 dir = (target - (throwPoint != null ? throwPoint.position : transform.position)).normalized;

        // tilt upward slightly so grenade arcs
        dir = Quaternion.AngleAxis(-upwardAngle, cam.transform.right) * dir;
        return dir;
    }

    public int  GrenadesLeft => _grenades;
    public void AddGrenade(int count = 1) => _grenades = Mathf.Min(_grenades + count, EffectiveMax);
    public void ResetGrenades() => _grenades = EffectiveMax;
}`,
      },
      {
        id: "Scripts__GrenadeCrate",
        path: "Scripts\\GrenadeCrate.cs",
        name: "GrenadeCrate.cs",
        description: `Pickup crate that replenishes the player's grenade count (capped by skill upgrades). Plays a brief animation and destroys itself on collection.`,
        code: `using UnityEngine;
using UnityEngine.Audio;

public class GrenadeCrate : MonoBehaviour
{
    public int grenadesGranted = 1;
    public GameObject collectEffect;
    public AudioClip pickupSound;
    public float pickupVolume = 1f;
    public AudioMixerGroup sfxGroup;

    private bool collected = false;

    public void OnShot()
    {
        if (collected) return;
        collected = true;

        // Whoever shot the crate gets the grenade
        GrenadeThrow receiver = null;
#if MULTI_BUILD
        bool networked = Mirror.NetworkServer.active || Mirror.NetworkClient.active;
        if (networked)
        {
            // This runs on the shooter's machine, and Camera.main there is the shooter's own camera
            Camera cam = Camera.main;
            if (cam != null) receiver = cam.GetComponentInParent<GrenadeThrow>();
        }
#endif
        if (receiver == null && GameManager.Instance != null) receiver = GameManager.Instance.grenadeThrow;
        if (receiver != null) receiver.AddGrenade(grenadesGranted);

        WavePopup popup = Object.FindFirstObjectByType<WavePopup>();
        if (popup != null) popup.ShowMessage("Grenade Picked Up!");

        if (collectEffect != null)
            Instantiate(collectEffect, transform.position, Quaternion.identity);

        PlayPickupSound();

#if MULTI_BUILD
        // A networked crate has to be removed by the host, or it stays on the other player's
        // screen and can be collected twice. Hide it here straight away, then ask the host.
        var identity = GetComponentInParent<Mirror.NetworkIdentity>();
        if (networked && identity != null && MultiGameManager.Instance != null)
        {
            identity.gameObject.SetActive(false);
            MultiGameManager.Instance.CmdDestroyObject(identity);
            return;
        }
#endif
        Destroy(gameObject);
    }

    void PlayPickupSound()
    {
        if (pickupSound == null) return;
        GameObject audio = new GameObject("GrenadePickupAudio");
        audio.transform.position = transform.position;
        AudioSource src = audio.AddComponent<AudioSource>();
        src.clip = pickupSound;
        src.volume = pickupVolume;
        src.spatialBlend = 1f;
        if (sfxGroup != null) src.outputAudioMixerGroup = sfxGroup;
        src.Play();
        Destroy(audio, pickupSound.length);
    }
}`,
      },
      {
        id: "Scripts__WeaponCameraReset",
        path: "Scripts\\WeaponCameraReset.cs",
        name: "WeaponCameraReset.cs",
        description: `Resets the weapon camera's local rotation back to default after switching weapons or un-ADS-ing, preventing the camera from snapping when animations end mid-frame.`,
        code: `using UnityEngine;

public class WeaponCameraReset : MonoBehaviour
{
    public WeaponManager weaponManager;
    public Camera playerCam;

    private Vector3 lastCamRotation;
    private WeaponData lastWeaponData;

    void Start()
    {
        if (playerCam == null)
            playerCam = Camera.main;
        if (playerCam != null) lastCamRotation = playerCam.transform.localEulerAngles;
    }

    void LateUpdate()
    {
        if (playerCam == null || weaponManager == null || weaponManager.currentWeapon == null)
            return;

        WeaponData currentData = weaponManager.currentWeapon.data;

        if (currentData != lastWeaponData)
        {
            playerCam.transform.localEulerAngles = lastCamRotation;
            lastWeaponData = currentData;
        }
        else
        {
            lastCamRotation = playerCam.transform.localEulerAngles;
        }
    }
}`,
      },
      {
        id: "Scripts__SniperZoom",
        path: "Scripts\\SniperZoom.cs",
        name: "SniperZoom.cs",
        description: `Handles sniper scope zoom: lerps the camera FOV from base to scoped FOV on right-click hold, enables a scope overlay UI element, and adjusts mouse sensitivity proportionally.`,
        code: `using UnityEngine;

public class SniperZoom : MonoBehaviour
{
    public WeaponManager weaponManager;
    public Camera playerCam;
    public GameObject scopeOverlay;
    public float scopeMouseSensitivity = 3f;
    public float maxYawAngle = 45f;
    public AimReticle aimReticle;
    public float scopeOverlayScale = 3f;

    private float targetFOV;
    private float defaultFOV;
    private bool isScoped = false;
    public bool IsScoped => isScoped;
    private float scopeXRotation = 0f;
    private float scopeYRotation = 0f;
    private float initialYRotation = 0f;
    private Vector3 originalCamRotation;

    void Start()
    {
        if (playerCam == null)
            playerCam = Camera.main;
        if (playerCam == null) { enabled = false; return; }

        defaultFOV = playerCam.fieldOfView;
        targetFOV = defaultFOV;
        originalCamRotation = playerCam.transform.localEulerAngles;
    }

    void Update()
    {
        if (weaponManager == null || weaponManager.currentWeapon == null)
            return;

        WeaponData data = weaponManager.currentWeapon.data;

        if (false && data != null && data.isSniper)
        {
            bool wasScoped = isScoped;
            bool adsHeld = PlayerInput.Instance != null ? PlayerInput.Instance.AdsHeld : KeyBindings.Held(GameActi
      on.Aim);
            isScoped = adsHeld;

            if (isScoped && !wasScoped)
            {
                scopeXRotation = playerCam.transform.localEulerAngles.x;
                scopeYRotation = playerCam.transform.localEulerAngles.y;
                initialYRotation = scopeYRotation;
                originalCamRotation = playerCam.transform.localEulerAngles;
                if (aimReticle != null) aimReticle.enabled = false;
            }
            else if (!isScoped && wasScoped)
            {
                playerCam.transform.localEulerAngles = originalCamRotation;
                if (aimReticle != null) aimReticle.enabled = true;
            }

            if (isScoped)
            {
                targetFOV = defaultFOV;
                if (scopeOverlay != null)
                {
                    scopeOverlay.SetActive(true);
                    scopeOverlay.transform.localScale = Vector3.Lerp(scopeOverlay.transform.localScale, Vector3.on
      e * scopeOverlayScale, Time.deltaTime * data.zoomSpeed);
                }

                float lookX = PlayerInput.Instance != null ? PlayerInput.Instance.LookX : Input.GetAxis("Mouse X")
      ;
                float lookY = PlayerInput.Instance != null ? PlayerInput.Instance.LookY : Input.GetAxis("Mouse Y")
      ;
                scopeYRotation += lookX * scopeMouseSensitivity;
                scopeXRotation -= lookY * scopeMouseSensitivity;
                scopeXRotation = Mathf.Clamp(scopeXRotation, -90f, 90f);

                float minYaw = initialYRotation - maxYawAngle;
                float maxYaw = initialYRotation + maxYawAngle;
                scopeYRotation = Mathf.Clamp(scopeYRotation, minYaw, maxYaw);

                playerCam.transform.localEulerAngles = new Vector3(scopeXRotation, scopeYRotation, 0f);
            }
            else
            {
                targetFOV = defaultFOV;
                if (scopeOverlay != null)
                {
                    scopeOverlay.SetActive(false);
                    scopeOverlay.transform.localScale = Vector3.one;
                }
            }
        }
        else
        {
            isScoped = false;
            targetFOV = defaultFOV;
            if (scopeOverlay != null)
                scopeOverlay.SetActive(false);
        }

        if (data != null)
            playerCam.fieldOfView = Mathf.Lerp(playerCam.fieldOfView, targetFOV, Time.deltaTime * data.zoomSpeed);
    }
}`,
      },
      {
        id: "Scripts__LineTracer",
        path: "Scripts\\LineTracer.cs",
        name: "LineTracer.cs",
        description: `Draws a temporary LineRenderer between two world points and auto-destroys after a brief duration — used for bullet tracers on hitscan weapons without physics overhead.`,
        code: `using UnityEngine;

public class LineTracer : MonoBehaviour
{
    public float speed = 200f;
    private Vector3 startPos;
    private Vector3 endPos;
    private LineRenderer lr;

    void Awake()
    {
        lr = GetComponent<LineRenderer>();
    }

    public void Init(Vector3 start, Vector3 end)
    {
        startPos = start;
        endPos = end;

        // Start with both points at the muzzle
        lr.SetPosition(0, startPos);
        lr.SetPosition(1, startPos);
    }

    void Update()
    {
        // Move the end point toward the hit point
        Vector3 current = lr.GetPosition(1);
        current = Vector3.MoveTowards(current, endPos, speed * Time.deltaTime);

        lr.SetPosition(1, current);

        // When it reaches the target, destroy it
        if (Vector3.Distance(current, endPos) < 0.1f)
            Destroy(gameObject);
    }
}`,
      },
      {
        id: "Scripts__Tracer",
        path: "Scripts\\Tracer.cs",
        name: "Tracer.cs",
        description: `Moves a small visual tracer along a pre-computed path each frame, simulating a visible bullet in flight. Destroys itself when it reaches the endpoint or travels its max range.`,
        code: `using UnityEngine;

public class Tracer : MonoBehaviour
{
    public float speed = 200f;
    private Vector3 target;

    public void Init(Vector3 start, Vector3 end)
    {
        target = end;

        // Rotate to face the hit point
        Vector3 dir = end - start;
        transform.rotation = Quaternion.LookRotation(dir);

        // Stretch the tracer to match distance (optional)
        float dist = dir.magnitude;
        transform.localScale = new Vector3(0.05f, 0.05f, dist);
    }

    void Update()
    {
        transform.position = Vector3.MoveTowards(transform.position, target, speed * Time.deltaTime);

        if (Vector3.Distance(transform.position, target) < 0.1f)
            Destroy(gameObject);
    }
}`,
      },
      {
        id: "Scripts__DecalFade",
        path: "Scripts\\DecalFade.cs",
        name: "DecalFade.cs",
        description: `Attached to bullet-hole decal GameObjects. Fades the material alpha to zero over configurable seconds, then destroys the object. Handles both _BaseColor and _Color shader property names and falls back to scale-shrink for shaders without alpha.`,
        code: `using UnityEngine;

/// <summary>
/// Makes a bullet hole fade out and remove itself after a set time.
/// Added to each bullet hole by RaycastWeapon when it is created.
/// </summary>
public class DecalFade : MonoBehaviour
{
    public float lifetime = 4f;   // seconds fully visible
    public float fadeTime = 1f;   // seconds to fade out after that

    static readonly int BaseColorId = Shader.PropertyToID("_BaseColor");
    static readonly int ColorId     = Shader.PropertyToID("_Color");

    private float _age;
    private Renderer[] _renderers;
    private int[] _colorIds;      // which colour property each renderer's material has, or -1
    private Color[] _startColors;
    private Vector3 _startScale;

    void Start()
    {
        _startScale = transform.localScale;
        _renderers = GetComponentsInChildren<Renderer>();
        _colorIds = new int[_renderers.Length];
        _startColors = new Color[_renderers.Length];
        for (int i = 0; i < _renderers.Length; i++)
        {
            Material m = _renderers[i].material; // own copy, so other holes are not faded with it
            _colorIds[i] = m.HasProperty(BaseColorId) ? BaseColorId : m.HasProperty(ColorId) ? ColorId : -1;
            if (_colorIds[i] != -1) _startColors[i] = m.GetColor(_colorIds[i]);
        }
    }

    void Update()
    {
        _age += Time.deltaTime;
        if (_age < lifetime) return;

        float t = fadeTime <= 0f ? 1f : Mathf.Clamp01((_age - lifetime) / fadeTime);
        if (t >= 1f) { Destroy(gameObject); return; }

        bool faded = false;
        for (int i = 0; i < _renderers.Length; i++)
        {
            if (_renderers[i] == null || _colorIds[i] == -1) continue;
            Color c = _startColors[i];
            c.a *= 1f - t;
            _renderers[i].material.SetColor(_colorIds[i], c);
            faded = true;
        }

        // A material with no colour to fade shrinks away instead
        if (!faded) transform.localScale = _startScale * (1f - t);
    }

    void OnDestroy()
    {
        if (_renderers == null) return;
        foreach (var r in _renderers)
            if (r != null) Destroy(r.material);
    }
}`,
      },
    ],
  },
  {
    name: "Skills & Progression",
    scripts: [
      {
        id: "Scripts__SkillTreeManager",
        path: "Scripts\\SkillTreeManager.cs",
        name: "SkillTreeManager.cs",
        description: `Persistent DontDestroyOnLoad singleton containing ~40+ skill upgrade fields. Load()/WritePrefs() serialise them to PlayerPrefs. TryUnlock(node) spends a point; ApplyUnlock(id) is a switch statement touching relevant weapon/gameplay fields. Co-op skill sharing via BeginSharing/EndSharing/ApplyShared/ClearUnlocks.`,
        code: `using UnityEngine;

public class SkillTreeManager : MonoBehaviour
{
    public static SkillTreeManager Instance;

    [Header("Points")]
    public int skillPoints = 0;

    [Header("Weapon Unlocks")]
    public bool pistolUnlocked  = true;
    public bool smgUnlocked     = false;
    public bool rifleUnlocked   = false;
    public bool shotgunUnlocked = false;
    public bool sniperUnlocked  = false;

    [Header("Passive Unlocks")]
    public bool extraAmmoUnlocked       = false;
    public bool fastReloadUnlocked      = false;
    public bool headshotBonusUnlocked   = false;
    public bool extraGrenadeUnlocked    = false;
    public bool killStreakPlusUnlocked  = false;
    public int  armorPierceTier         = 0;
    public int  grenadeRadiusTier        = 0;
    public int  grenadeDamageTier        = 0;
    public bool alienBountyUnlocked      = false;
    public bool damageDropsUnlocked      = false;
    public bool grenadeDropsUnlocked     = false;
    public bool doubleDropUnlocked      = false;
    public bool powerUpPlusUnlocked     = false;
    public bool multiKillBonusUnlocked  = false;
    public bool doublePointsSkillUnlocked = false;
    public bool pointsDropsUnlocked     = false;

    [Header("Pistol Upgrades")]
    public bool hollowPointUnlocked  = false;
    public bool hairTriggerUnlocked  = false;
    public bool extendedMagUnlocked  = false;
    public bool quickDrawUnlocked    = false;

    [Header("SMG Upgrades")]
    public bool smgExtendedMagUnlocked = false;
    public bool smgDrumMagUnlocked     = false;

    [Header("Rifle Upgrades")]
    public bool rifleAPRoundsUnlocked   = false;
    public bool rifleHeavyBarrelUnlocked = false;

    [Header("Shotgun Upgrades")]
    public bool shotgunSlugsUnlocked = false;

    [Header("Sniper Upgrades")]
    public bool sniperIncendiaryUnlocked  = false;
    public bool sniperExtendedMagUnlocked = false;

    [Header("Speed Loader")]
    public int speedLoaderTier = 0; // 1-3

    [Header("Passive Values")]
    public float extraAmmoMultiplier    = 1.25f;
    public float fastReloadMultiplier   = 0.8f;
    public float hollowPointMultiplier  = 2.0f;
    public float hairTriggerMultiplier  = 0.7f;  // lower fireRate = faster
    public int   extendedMagBonus      = 8;
    public float quickDrawMultiplier   = 0.4f;   // fraction of switch time
    public float speedLoaderReduction  = 0.2f;   // per tier
    public int   smgExtendedMagBonus  = 15;
    public int   smgDrumMagBonus      = 30;
    public float rifleHeavyBarrelDamageMult  = 1.5f;
    public float rifleHeavyBarrelFireRateMult = 1.2f; // higher = slower
    public float shotgunSlugDamageMult = 35f;
    public int   shotgunSlugRange      = 300;
    public float shotgunSlugKnockback  = 18f;
    public float incendiaryDPS        = 20f;
    public float incendiaryDuration   = 3f;
    public int   sniperExtendedMagBonus = 3;
    public int   headshotBonusExtra     = 50;
    public int   extraGrenadeAmount     = 1;
    public float killStreakDurationMult = 2f;
    public float grenadeRadiusPerTier   = 0.5f; // +50% per tier
    public float grenadeDamagePerTier  = 1.0f; // +100% per tier (doubles, triples, quadruples)
    public float doubleDamageDurationMult = 2f;
    public float doublePointsDurationMult = 2f;
    public int   multiKillBonusExtra    = 100;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
        DontDestroyOnLoad(gameObject);
        Load();
    }

    // ?? Co-op skill sharing ??????????????????????????????????????????????????
    // During a co-op match each player also gets the other player's skills. Those are
    // on loan for the match only: what gets saved is always just what you bought yourself.

    private bool _sharing;

    // Raised when I buy a skill, so co-op can pass it to the other player
    public static event System.Action<string> SkillBought;

    public void BeginSharing()
    {
        EndSharing();
        _sharing = true;
    }

    public void EndSharing()
    {
        if (!_sharing) return;
        _sharing = false;
        Load(); // back to my own saved skills
        WeaponManager.Instance?.NotifyHUD();
    }

    // A skill the other player owns. Never lowers a tier I already have.
    public void ApplyShared(string id)
    {
        int ap = armorPierceTier, gr = grenadeRadiusTier, gd = grenadeDamageTier, sl = speedLoaderTier;
        ApplyUnlock(id);
        armorPierceTier   = Mathf.Max(armorPierceTier, ap);
        grenadeRadiusTier = Mathf.Max(grenadeRadiusTier, gr);
        grenadeDamageTier = Mathf.Max(grenadeDamageTier, gd);
        speedLoaderTier   = Mathf.Max(speedLoaderTier, sl);
    }

    // Co-op: a player reset the skills, so every skill in use this match goes on this
    // machine too. With alsoSaved, this player's saved skills are wiped as well (their saved
    // solo skill points are left alone).
    public void ClearUnlocks(bool alsoSaved = false)
    {
        pistolUnlocked = true;
        smgUnlocked = rifleUnlocked = shotgunUnlocked = sniperUnlocked = false;
        extraAmmoUnlocked = fastReloadUnlocked = headshotBonusUnlocked = false;
        extraGrenadeUnlocked = killStreakPlusUnlocked = false;
        armorPierceTier = grenadeRadiusTier = grenadeDamageTier = speedLoaderTier = 0;
        alienBountyUnlocked = damageDropsUnlocked = grenadeDropsUnlocked = false;
        doubleDropUnlocked = powerUpPlusUnlocked = multiKillBonusUnlocked = false;
        pointsDropsUnlocked = doublePointsSkillUnlocked = false;
        hollowPointUnlocked = hairTriggerUnlocked = extendedMagUnlocked = quickDrawUnlocked = false;
        smgExtendedMagUnlocked = smgDrumMagUnlocked = false;
        rifleAPRoundsUnlocked = rifleHeavyBarrelUnlocked = false;
        shotgunSlugsUnlocked = false;
        sniperIncendiaryUnlocked = sniperExtendedMagUnlocked = false;

        if (alsoSaved)
        {
            // Write the now-empty skills, keeping the saved solo points as they were
            int live = skillPoints;
            skillPoints = PlayerPrefs.GetInt("SP_points", 0);
            WritePrefs();
            skillPoints = live;
        }
        WeaponManager.Instance?.NotifyHUD();
    }

    // Everything I currently own, as skill ids
    public System.Collections.Generic.List<string> OwnedIds()
    {
        var ids = new System.Collections.Generic.List<string>();
        void Add(bool owned, string id) { if (owned) ids.Add(id); }
        Add(smgUnlocked, "smg"); Add(rifleUnlocked, "rifle");
        Add(shotgunUnlocked, "shotgun"); Add(sniperUnlocked, "sniper");
        Add(extraAmmoUnlocked, "extra_ammo"); Add(fastReloadUnlocked, "fast_reload");
        Add(headshotBonusUnlocked, "headshot_bonus"); Add(extraGrenadeUnlocked, "extra_grenade");
        Add(killStreakPlusUnlocked, "kill_streak_plus");
        Add(armorPierceTier > 0, "armor_pierce_" + armorPierceTier);
        Add(grenadeRadiusTier > 0, "grenade_radius_" + grenadeRadiusTier);
        Add(grenadeDamageTier > 0, "grenade_damage_" + grenadeDamageTier);
        Add(speedLoaderTier > 0, "speed_loader_" + speedLoaderTier);
        Add(alienBountyUnlocked, "alien_bounty"); Add(damageDropsUnlocked, "damage_drops");
        Add(grenadeDropsUnlocked, "grenade_drops"); Add(doubleDropUnlocked, "double_drop");
        Add(powerUpPlusUnlocked, "power_up_plus"); Add(multiKillBonusUnlocked, "multi_kill_bonus");
        Add(pointsDropsUnlocked, "points_drops"); Add(doublePointsSkillUnlocked, "double_pts_skill");
        Add(hollowPointUnlocked, "hollow_point"); Add(hairTriggerUnlocked, "hair_trigger");
        Add(extendedMagUnlocked, "extended_mag"); Add(quickDrawUnlocked, "quick_draw");
        Add(smgExtendedMagUnlocked, "smg_extended_mag"); Add(smgDrumMagUnlocked, "smg_drum_mag");
        Add(rifleAPRoundsUnlocked, "rifle_ap_rounds"); Add(rifleHeavyBarrelUnlocked, "rifle_heavy_barrel");
        Add(shotgunSlugsUnlocked, "shotgun_slugs");
        Add(sniperIncendiaryUnlocked, "sniper_incendiary"); Add(sniperExtendedMagUnlocked, "sniper_extended_mag");
        return ids;
    }

    void Save(string justBought = null)
    {
        if (_sharing)
        {
            // Save only my own skills: swap the borrowed ones out, write, swap them back
            // (my own saved points are left alone: co-op spends from the shared pool)
            string live = JsonUtility.ToJson(this);
            Load();
            if (justBought != null) ApplyUnlock(justBought);
            WritePrefs();
            JsonUtility.FromJsonOverwrite(live, this);
            WeaponManager.Instance?.NotifyHUD();
            return;
        }
        WritePrefs();
    }

    void WritePrefs()
    {
        PlayerPrefs.SetInt("SP_points", skillPoints);
        PlayerPrefs.SetInt("SP_smg",              smgUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_rifle",            rifleUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_shotgun",          shotgunUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_sniper",           sniperUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_extra_ammo",       extraAmmoUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_fast_reload",      fastReloadUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_headshot_bonus",   headshotBonusUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_extra_grenade",    extraGrenadeUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_kill_streak_plus", killStreakPlusUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_armor_pierce_tier", armorPierceTier);
        PlayerPrefs.SetInt("SP_grenade_radius_tier", grenadeRadiusTier);
        PlayerPrefs.SetInt("SP_grenade_damage_tier", grenadeDamageTier);
        PlayerPrefs.SetInt("SP_alien_bounty",      alienBountyUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_damage_drops",      damageDropsUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_grenade_drops",     grenadeDropsUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_double_drop",      doubleDropUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_power_up_plus",    powerUpPlusUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_multi_kill_bonus", multiKillBonusUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_double_pts_skill", doublePointsSkillUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_points_drops", pointsDropsUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_hollow_point",    hollowPointUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_hair_trigger",    hairTriggerUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_extended_mag",    extendedMagUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_quick_draw",      quickDrawUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_speed_loader_tier", speedLoaderTier);
        PlayerPrefs.SetInt("SP_smg_ext_mag",        smgExtendedMagUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_smg_drum_mag",       smgDrumMagUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_rifle_ap",           rifleAPRoundsUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_rifle_heavy",        rifleHeavyBarrelUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_shotgun_slugs",      shotgunSlugsUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_sniper_incendiary",  sniperIncendiaryUnlocked ? 1 : 0);
        PlayerPrefs.SetInt("SP_sniper_ext_mag",     sniperExtendedMagUnlocked ? 1 : 0);
        PlayerPrefs.Save();
    }

    void Load()
    {
        skillPoints       = PlayerPrefs.GetInt("SP_points", 0);
        smgUnlocked       = PlayerPrefs.GetInt("SP_smg",              0) == 1;
        rifleUnlocked     = PlayerPrefs.GetInt("SP_rifle",            0) == 1;
        shotgunUnlocked   = PlayerPrefs.GetInt("SP_shotgun",          0) == 1;
        sniperUnlocked    = PlayerPrefs.GetInt("SP_sniper",           0) == 1;
        extraAmmoUnlocked       = PlayerPrefs.GetInt("SP_extra_ammo",       0) == 1;
        fastReloadUnlocked      = PlayerPrefs.GetInt("SP_fast_reload",      0) == 1;
        headshotBonusUnlocked   = PlayerPrefs.GetInt("SP_headshot_bonus",   0) == 1;
        extraGrenadeUnlocked    = PlayerPrefs.GetInt("SP_extra_grenade",    0) == 1;
        killStreakPlusUnlocked  = PlayerPrefs.GetInt("SP_kill_streak_plus", 0) == 1;
        armorPierceTier         = PlayerPrefs.GetInt("SP_armor_pierce_tier", 0);
        grenadeRadiusTier        = PlayerPrefs.GetInt("SP_grenade_radius_tier", 0);
        grenadeDamageTier        = PlayerPrefs.GetInt("SP_grenade_damage_tier", 0);
        alienBountyUnlocked      = PlayerPrefs.GetInt("SP_alien_bounty",      0) == 1;
        damageDropsUnlocked      = PlayerPrefs.GetInt("SP_damage_drops",      0) == 1;
        grenadeDropsUnlocked     = PlayerPrefs.GetInt("SP_grenade_drops",     0) == 1;
        doubleDropUnlocked      = PlayerPrefs.GetInt("SP_double_drop",      0) == 1;
        powerUpPlusUnlocked     = PlayerPrefs.GetInt("SP_power_up_plus",    0) == 1;
        multiKillBonusUnlocked  = PlayerPrefs.GetInt("SP_multi_kill_bonus", 0) == 1;
        doublePointsSkillUnlocked = PlayerPrefs.GetInt("SP_double_pts_skill", 0) == 1;
        pointsDropsUnlocked     = PlayerPrefs.GetInt("SP_points_drops", 0) == 1;
        hollowPointUnlocked     = PlayerPrefs.GetInt("SP_hollow_point",     0) == 1;
        hairTriggerUnlocked     = PlayerPrefs.GetInt("SP_hair_trigger",     0) == 1;
        extendedMagUnlocked     = PlayerPrefs.GetInt("SP_extended_mag",     0) == 1;
        quickDrawUnlocked       = PlayerPrefs.GetInt("SP_quick_draw",       0) == 1;
        speedLoaderTier           = PlayerPrefs.GetInt("SP_speed_loader_tier", 0);
        smgExtendedMagUnlocked    = PlayerPrefs.GetInt("SP_smg_ext_mag",        0) == 1;
        smgDrumMagUnlocked        = PlayerPrefs.GetInt("SP_smg_drum_mag",       0) == 1;
        rifleAPRoundsUnlocked     = PlayerPrefs.GetInt("SP_rifle_ap",           0) == 1;
        rifleHeavyBarrelUnlocked  = PlayerPrefs.GetInt("SP_rifle_heavy",        0) == 1;
        shotgunSlugsUnlocked      = PlayerPrefs.GetInt("SP_shotgun_slugs",      0) == 1;
        sniperIncendiaryUnlocked  = PlayerPrefs.GetInt("SP_sniper_incendiary",  0) == 1;
        sniperExtendedMagUnlocked = PlayerPrefs.GetInt("SP_sniper_ext_mag",     0) == 1;
    }

    public void AwardPoint()
    {
        skillPoints++;
        Save();
    }

    public bool TryUnlock(SkillNode node)
    {
        if (skillPoints < node.cost) return false;
        if (node.isUnlocked) return false;

        skillPoints -= node.cost;
        node.isUnlocked = true;
        ApplyUnlock(node.skillId);
        Save(node.skillId);
        SkillBought?.Invoke(node.skillId);
        return true;
    }

    void ApplyUnlock(string id)
    {
        switch (id)
        {
            case "smg":      smgUnlocked = true;     WeaponManager.Instance?.NotifyHUD(); break;
            case "rifle":    rifleUnlocked = true;   WeaponManager.Instance?.NotifyHUD(); break;
            case "shotgun":  shotgunUnlocked = true; WeaponManager.Instance?.NotifyHUD(); break;
            case "sniper":   sniperUnlocked = true;  WeaponManager.Instance?.NotifyHUD(); break;

            case "extra_ammo":
                extraAmmoUnlocked = true;
                break;
            case "fast_reload":
                fastReloadUnlocked = true;
                break;
            case "headshot_bonus":
                headshotBonusUnlocked = true;
                break;
            case "extra_grenade":
                extraGrenadeUnlocked = true;
                break;
            case "kill_streak_plus":
                killStreakPlusUnlocked = true;
                break;
            case "armor_pierce_1":
            case "armor_pierce_2":
            case "armor_pierce_3":
                armorPierceTier = int.Parse(id[id.Length - 1].ToString());
                break;
            case "grenade_radius_1":
            case "grenade_radius_2":
            case "grenade_radius_3":
            case "grenade_radius_4":
            case "grenade_radius_5":
                grenadeRadiusTier = int.Parse(id[id.Length - 1].ToString());
                break;
            case "grenade_damage_1":
            case "grenade_damage_2":
            case "grenade_damage_3":
                grenadeDamageTier = int.Parse(id[id.Length - 1].ToString());
                break;
            case "alien_bounty":
                alienBountyUnlocked = true;
                break;
            case "damage_drops":
                damageDropsUnlocked = true;
                break;
            case "grenade_drops":
                grenadeDropsUnlocked = true;
                break;
            case "double_drop":
                doubleDropUnlocked = true;
                break;
            case "power_up_plus":
                powerUpPlusUnlocked = true;
                break;
            case "multi_kill_bonus":
                multiKillBonusUnlocked = true;
                break;
            case "points_drops":
                pointsDropsUnlocked = true;
                break;
            case "double_pts_skill":
                doublePointsSkillUnlocked = true;
                break;
            case "hollow_point":
                hollowPointUnlocked = true;
                break;
            case "hair_trigger":
                hairTriggerUnlocked = true;
                break;
            case "extended_mag":
                extendedMagUnlocked = true;
                break;
            case "quick_draw":
                quickDrawUnlocked = true;
                break;
            case "speed_loader_1":
            case "speed_loader_2":
            case "speed_loader_3":
                speedLoaderTier = int.Parse(id[id.Length - 1].ToString());
                break;
            case "smg_extended_mag":    smgExtendedMagUnlocked = true;    break;
            case "smg_drum_mag":        smgDrumMagUnlocked = true;        break;
            case "rifle_ap_rounds":     rifleAPRoundsUnlocked = true;     break;
            case "rifle_heavy_barrel":  rifleHeavyBarrelUnlocked = true;  break;
            case "shotgun_slugs":       shotgunSlugsUnlocked = true;      break;
            case "sniper_incendiary":   sniperIncendiaryUnlocked = true;  break;
            case "sniper_extended_mag": sniperExtendedMagUnlocked = true; break;
        }
    }

    public void Reset()
    {
        Save();
        if (WeaponManager.Instance != null)
        {
            WeaponManager.Instance.ResetAllWeapons();
            WeaponManager.Instance.EquipWeapon(WeaponManager.Instance.pistolData);
        }
    }
}`,
      },
      {
        id: "Scripts__SkillTreeUI",
        path: "Scripts\\SkillTreeUI.cs",
        name: "SkillTreeUI.cs",
        description: `UI Toolkit skill-store overlay shown between waves. NodeData dictionary maps skill ids to wave requirements and costs. OnUnlock() triggers with a confirm flow. Controller navigation uses LB/RB to switch zones and right-stick to scroll the grid.`,
        code: `using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UIElements;

public class SkillTreeUI : MonoBehaviour
{
    public static SkillTreeUI Instance;

    [SerializeField] private UIDocument uiDocument;
    [SerializeField] private VisualTreeAsset skillTreeAsset;

    private VisualElement root;
    private Label pointsText;
    private Toggle autoOpenToggle;
    private System.Action onContinue;

    // True whenever the skill menu is actually on screen, however it was opened.
    // (The setter is kept so existing code compiles; the value always follows the screen.)
    public bool IsOpen
    {
        get => root != null && root.style.display == DisplayStyle.Flex;
        private set { }
    }

    private struct NodeInfo { public int wave; public int cost; }

    // Set to true to bring back the per-skill wave requirements in NodeData
    private static readonly bool WaveRequirementsEnabled = false;

    private static readonly Dictionary<string, NodeInfo> NodeData = new Dictionary<string, NodeInfo>
    {
        { "alien_bounty",     new NodeInfo { wave = 1, cost = 2 } },
        { "damage_drops",     new NodeInfo { wave = 0, cost = 1 } },
        { "grenade_drops",    new NodeInfo { wave = 0, cost = 1 } },
        { "smg",              new NodeInfo { wave = 1, cost = 3 } },
        { "extra_ammo",       new NodeInfo { wave = 0, cost = 2 } },
        { "fast_reload",      new NodeInfo { wave = 0, cost = 2 } },
        { "rifle",            new NodeInfo { wave = 3, cost = 4 } },
        { "headshot_bonus",   new NodeInfo { wave = 1, cost = 2 } },
        { "extra_grenade",    new NodeInfo { wave = 1, cost = 3 } },
        { "shotgun",          new NodeInfo { wave = 1, cost = 1 } },
        { "kill_streak_plus", new NodeInfo { wave = 3, cost = 3 } },
        { "armor_pierce_1",   new NodeInfo { wave = 2, cost = 1 } },
        { "armor_pierce_2",   new NodeInfo { wave = 3, cost = 2 } },
        { "armor_pierce_3",   new NodeInfo { wave = 4, cost = 3 } },
        { "sniper",           new NodeInfo { wave = 7, cost = 6 } },
        { "grenade_damage_1", new NodeInfo { wave = 1, cost = 1 } },
        { "grenade_damage_2", new NodeInfo { wave = 3, cost = 2 } },
        { "grenade_damage_3", new NodeInfo { wave = 5, cost = 3 } },
        { "grenade_radius_1", new NodeInfo { wave = 2, cost = 1 } },
        { "grenade_radius_2", new NodeInfo { wave = 3, cost = 2 } },
        { "grenade_radius_3", new NodeInfo { wave = 4, cost = 3 } },
        { "grenade_radius_4", new NodeInfo { wave = 5, cost = 4 } },
        { "grenade_radius_5", new NodeInfo { wave = 6, cost = 5 } },
        { "double_drop",      new NodeInfo { wave = 5, cost = 3 } },
        { "power_up_plus",    new NodeInfo { wave = 7, cost = 5 } },
        { "multi_kill_bonus", new NodeInfo { wave = 7, cost = 4 } },
        { "points_drops",     new NodeInfo { wave = 0, cost = 1 } },
        { "double_pts_skill", new NodeInfo { wave = 3, cost = 3 } },
        { "hollow_point",    new NodeInfo { wave = 0, cost = 2 } },
        { "hair_trigger",    new NodeInfo { wave = 0, cost = 2 } },
        { "extended_mag",    new NodeInfo { wave = 0, cost = 2 } },
        { "quick_draw",      new NodeInfo { wave = 0, cost = 1 } },
        { "speed_loader_1",  new NodeInfo { wave = 0, cost = 2 } },
        { "speed_loader_2",  new NodeInfo { wave = 2, cost = 3 } },
        { "speed_loader_3",  new NodeInfo { wave = 4, cost = 4 } },
        { "smg_extended_mag",    new NodeInfo { wave = 1, cost = 2 } },
        { "smg_drum_mag",        new NodeInfo { wave = 3, cost = 3 } },
        { "rifle_ap_rounds",     new NodeInfo { wave = 3, cost = 3 } },
        { "rifle_heavy_barrel",  new NodeInfo { wave = 4, cost = 3 } },
        { "shotgun_slugs",       new NodeInfo { wave = 1, cost = 2 } },
        { "sniper_incendiary",   new NodeInfo { wave = 7, cost = 3 } },
        { "sniper_extended_mag", new NodeInfo { wave = 7, cost = 2 } },
    };

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    private bool openedMidWave = false;

    private int _closedFrame = -1;

    /// <summary>
    /// True while the skill menu is open, and for the rest of the frame in which Escape closed
    /// it. Everything else that listens for Escape (pause, quit) checks this and does nothing.
    /// </summary>
    public static bool OwnsEscape =>
        Instance != null && (Instance.IsOpen || Instance._closedFrame == Time.frameCount);

    // Controller navigation state
    private int   _navIdx;
    private float _navCooldown;
    private const float SkillNavDelay = 0.18f;
    private bool  _inScrollZone;
    private VisualElement _skillFocused;

    void Update()
    {
        bool skillStoreKey = PlayerInput.Instance != null ? PlayerInput.Instance.SkillStorePressed : Input.GetKeyD
      own(KeyCode.F3);
        bool menuVisible   = root != null && root.style.display == DisplayStyle.Flex;

        // B button or Escape closes the skill menu (Escape must never leave the game from here)
        if (menuVisible && (Input.GetKeyDown(KeyCode.JoystickButton1) || Input.GetKeyDown(KeyCode.Escape)))
        {
            _closedFrame = Time.frameCount;
            CloseSkillMenu();
            return;
        }

        if (skillStoreKey && root != null && !PauseMenu.IsPaused)
        {
            if (!menuVisible)
            {
                openedMidWave = true;
                IsOpen = true;
                RefreshAll();
                root.style.display = DisplayStyle.Flex;
                if (UFOSpawner.Instance != null) UFOSpawner.Instance.Paused = true;
                SetUFOHumPaused(true);
                Time.timeScale = 0f;
                _navIdx = 0;
                _inScrollZone = false;
                FocusFirstButton();
            }
            else if (openedMidWave)
            {
                CloseSkillMenu();
            }
            return;
        }

        if (menuVisible) HandleControllerNav();
    }

    void CloseSkillMenu()
    {
        CancelResetConfirm();
        if (openedMidWave)
        {
            openedMidWave = false;
            IsOpen = false;
            root.style.display = DisplayStyle.None;
            if (UFOSpawner.Instance != null) UFOSpawner.Instance.Paused = false;
            SetUFOHumPaused(false);
            Time.timeScale = 1f;
        }
        else
        {
            Hide();
            onContinue?.Invoke();
        }
    }

    void HandleControllerNav()
    {
        // Right stick scrolls the scroll view
        float ry = SkillSafeAxis("RightStickY");
        if (Mathf.Abs(ry) > 0.1f)
        {
            var sv = root.Q<ScrollView>();
            if (sv != null)
            {
                var offset = sv.scrollOffset;
                float spd = PlayerInput.Instance != null ? PlayerInput.Instance.scrollSpeed : 600f;
                offset.y += ry * spd * Time.unscaledDeltaTime;
                sv.scrollOffset = offset;
            }
        }

        // LB / RB toggle between outer buttons and scroll zone
        bool lb = Input.GetKeyDown(KeyCode.JoystickButton4);
        bool rb = Input.GetKeyDown(KeyCode.JoystickButton5);
        if (lb || rb)
        {
            _inScrollZone = !_inScrollZone;
            _navIdx = 0;
            _navCooldown = SkillNavDelay;
            FocusCurrentZone();
            return;
        }

        // A button = activate focused element
        if (Input.GetKeyDown(KeyCode.JoystickButton0))
        {
            if (_skillFocused is Toggle t)
                t.value = !t.value;
            else if (_skillFocused != null)
            {
                using var evt = NavigationSubmitEvent.GetPooled();
                _skillFocused.SendEvent(evt);
            }
            return;
        }

        // Left/right D-pad flips a toggle when one is focused in outer zone
        if (!_inScrollZone && _skillFocused is Toggle tog)
        {
            float dh = SkillSafeAxis("DpadX");
            if (Mathf.Abs(dh) < 0.3f)
            {
                if (Input.GetKeyDown(KeyCode.JoystickButton13)) dh =  1f;
                if (Input.GetKeyDown(KeyCode.JoystickButton12)) dh = -1f;
            }
            if (Mathf.Abs(dh) > 0.3f)
            {
                tog.value = !tog.value;
                _navCooldown = SkillNavDelay * 3f;
                return;
            }
        }

        _navCooldown -= Time.unscaledDeltaTime;
        if (_navCooldown > 0f) return;

        float v  = Input.GetAxisRaw("Vertical");
        float dv = SkillSafeAxis("DpadY");
        if (Mathf.Abs(dv) > 0.3f) v = dv;
        if (Mathf.Abs(v) < 0.5f)
        {
            if (Input.GetKey(KeyCode.JoystickButton10)) v =  1f;
            if (Input.GetKey(KeyCode.JoystickButton11)) v = -1f;
        }
        if (Mathf.Abs(v) < 0.5f) return;

        var buttons = _inScrollZone ? BuildUnlockList() : BuildOuterList();
        if (buttons.Count == 0) return;
        _navIdx = Mathf.Clamp(_navIdx, 0, buttons.Count - 1);
        _navIdx = ((_navIdx + (v > 0 ? -1 : 1)) + buttons.Count) % buttons.Count;
        var target = buttons[_navIdx];
        SetSkillFocus(target);
        if (_inScrollZone) root.Q<ScrollView>()?.ScrollTo(target);
        _navCooldown = SkillNavDelay;
    }

    void SetSkillFocus(VisualElement el)
    {
        _skillFocused?.RemoveFromClassList("controller-focus");
        _skillFocused = el;
        _skillFocused?.AddToClassList("controller-focus");
        _skillFocused?.Focus();
    }

    void FocusCurrentZone()
    {
        var list = _inScrollZone ? BuildUnlockList() : BuildOuterList();
        if (list.Count > 0)
        {
            SetSkillFocus(list[0]);
            if (_inScrollZone) root.Q<ScrollView>()?.ScrollTo(list[0]);
        }
    }

    List<VisualElement> BuildOuterList()
    {
        var list = new List<VisualElement>();
        var rst = root.Q<Button>("reset-btn");
        if (rst != null) list.Add(rst);
        var tog = root.Q<Toggle>("auto-open-toggle");
        if (tog != null) list.Add(tog);
        var cont = root.Q<Button>("continue-btn");
        if (cont != null) list.Add(cont);
        return list;
    }

    List<VisualElement> BuildUnlockList()
    {
        var list = new List<VisualElement>();
        root.Query<Button>(className: "unlock-btn").ForEach(b => { if (b.enabledSelf) list.Add(b); });
        return list;
    }

    static float SkillSafeAxis(string name) { try { return Input.GetAxisRaw(name); } catch { return 0f; } }

    void Start()
    {
        if (uiDocument == null) uiDocument = GetComponent<UIDocument>();
        root = uiDocument.rootVisualElement;
        root.panel.visualTree.RegisterCallback<KeyDownEvent>(e =>
        {
            if (e.keyCode == KeyCode.Tab) { e.StopPropagation(); }
        }, TrickleDown.TrickleDown);
        root.style.display = DisplayStyle.None;

        pointsText = root.Q<Label>("points-text");

        root.Q<Button>("continue-btn").clicked += OnContinue;
        root.Q<Button>("reset-btn").clicked += OnResetProgress;

        autoOpenToggle = root.Q<Toggle>("auto-open-toggle");
        if (autoOpenToggle != null)
            autoOpenToggle.RegisterValueChangedCallback(e =>
            {
                var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
                if (settings == null) return;
                settings.autoOpenSkillStore = e.newValue;
                settings.Save();
            });

        foreach (var kvp in NodeData)
            SetupNode(kvp.Key, kvp.Value.wave, kvp.Value.cost);
    }

    void SetupNode(string id, int requiredWave, int cost)
    {
        var node = root.Q<VisualElement>("node-" + id);
        if (node == null) return;

        var btn = node.Q<Button>(className: "unlock-btn");
        if (btn != null)
            btn.clicked += () => OnUnlock(id, cost, requiredWave);
    }

    public void Show(System.Action onContinueCallback)
    {
        onContinue = onContinueCallback;
        RefreshAll();
        root.style.display = DisplayStyle.Flex;
        if (UFOSpawner.Instance != null) UFOSpawner.Instance.Paused = true;
        SetUFOHumPaused(true);
        Time.timeScale = 0f;
        IsOpen = true;
        _inScrollZone = false;
        FocusFirstButton();
    }

    public void Hide()
    {
        root.style.display = DisplayStyle.None;
        if (UFOSpawner.Instance != null) UFOSpawner.Instance.Paused = false;
        SetUFOHumPaused(false);
        Time.timeScale = 1f;
        IsOpen = false;
    }

    void FocusFirstButton()
    {
        _inScrollZone = false;
        var list = BuildOuterList();
        if (list.Count > 0)
        {
            // Start on continue (last item); up-arrow reaches toggle, down wraps to reset
            _navIdx = list.Count - 1;
            SetSkillFocus(list[_navIdx]);
        }
    }

    void SetUFOHumPaused(bool paused)
    {
        var ufo = Object.FindFirstObjectByType<UFOHealth>();
        if (ufo == null) return;
        var src = ufo.GetComponent<AudioSource>();
        if (src == null) return;
        if (paused) src.Pause();
        else src.UnPause();
    }

    void OnContinue()
    {
        CancelResetConfirm();
        Hide();
        onContinue?.Invoke();
    }

    private bool awaitingResetConfirm = false;

    void OnResetProgress()
    {
        if (!awaitingResetConfirm)
        {
            awaitingResetConfirm = true;
            var btn = root.Q<Button>("reset-btn");
            if (btn != null) btn.text = "CONFIRM RESET?";
            return;
        }

        awaitingResetConfirm = false;

        var stm = SkillTreeManager.Instance;
        if (stm == null) return;

        stm.skillPoints = 0;
        stm.pistolUnlocked  = true;
        stm.smgUnlocked     = false;
        stm.rifleUnlocked   = false;
        stm.shotgunUnlocked = false;
        stm.sniperUnlocked  = false;
        stm.extraAmmoUnlocked = stm.fastReloadUnlocked = stm.headshotBonusUnlocked = false;
        stm.extraGrenadeUnlocked = stm.killStreakPlusUnlocked = false;
        stm.grenadeRadiusTier = 0;
        stm.grenadeDamageTier = 0;
        stm.armorPierceTier = 0;
        stm.alienBountyUnlocked = stm.damageDropsUnlocked = stm.grenadeDropsUnlocked = stm.doubleDropUnlocked = st
      m.powerUpPlusUnlocked = stm.multiKillBonusUnlocked = false;
        stm.hollowPointUnlocked = stm.hairTriggerUnlocked = stm.extendedMagUnlocked = stm.quickDrawUnlocked = fals
      e;
        stm.speedLoaderTier = 0;
        stm.smgExtendedMagUnlocked = stm.smgDrumMagUnlocked = false;
        stm.rifleAPRoundsUnlocked = stm.rifleHeavyBarrelUnlocked = false;
        stm.shotgunSlugsUnlocked = false;
        stm.sniperIncendiaryUnlocked = stm.sniperExtendedMagUnlocked = false;
        stm.doublePointsSkillUnlocked = stm.pointsDropsUnlocked = false;

        foreach (var key in new[] { "SP_points","SP_smg","SP_rifle","SP_shotgun","SP_sniper",
            "SP_extra_ammo","SP_fast_reload","SP_headshot_bonus","SP_extra_grenade",
            "SP_kill_streak_plus","SP_armor_pierce_tier","SP_grenade_radius_tier","SP_grenade_drops","SP_damage_dr
      ops","SP_alien_bounty",
            "SP_double_drop","SP_power_up_plus","SP_multi_kill_bonus",
            "SP_grenade_damage_tier",
            "SP_hollow_point","SP_hair_trigger","SP_extended_mag","SP_quick_draw","SP_speed_loader_tier",
            "SP_smg_ext_mag","SP_smg_drum_mag","SP_rifle_ap","SP_rifle_heavy",
            "SP_shotgun_slugs","SP_sniper_incendiary","SP_sniper_ext_mag","SP_double_pts_skill","SP_points_drops" 
      })
            PlayerPrefs.DeleteKey(key);
        PlayerPrefs.Save();
        if (WeaponManager.Instance != null) WeaponManager.Instance.ForgetSavedAmmo();

#if MULTI_BUILD
        // Co-op: the reset applies to both players' skills for this match
        if (MultiGameManager.Instance != null) MultiGameManager.Instance.ResetSharedSkills();
#endif

        RefreshAll();
    }

    void CancelResetConfirm()
    {
        if (!awaitingResetConfirm) return;
        awaitingResetConfirm = false;
        var btn = root.Q<Button>("reset-btn");
        if (btn != null) btn.text = "RESET PROGRESS";
    }

    void OnUnlock(string id, int cost, int requiredWave)
    {
        var stm = SkillTreeManager.Instance;
        if (stm == null) return;
        if (stm.skillPoints < cost) return;

        // Check wave requirement
        var wm = FindFirstObjectByType<WaveManager>();
        int currentWave = wm != null ? wm.currentWaveIndex : 0;
        if (WaveRequirementsEnabled && currentWave < requiredWave) return;
        if (!WeaponOwned(stm, id)) return;

        // Check not already unlocked
        var node = root.Q<VisualElement>("node-" + id);
        if (node != null && node.ClassListContains("node--unlocked")) return;

        // Tiered skills must be purchased in order
        if (MissingPrereq(stm, id) != null) return;

        stm.skillPoints -= cost;

        // Create a temporary SkillNode to pass to ApplyUnlock via TryUnlock
        var tempNode = new GameObject("TempSkillNode").AddComponent<SkillNode>();
        tempNode.skillId = id;
        tempNode.cost = 0;
        tempNode.isUnlocked = false;
        stm.TryUnlock(tempNode);
        Destroy(tempNode.gameObject);

        RefreshAll();
    }

    static bool WeaponOwned(SkillTreeManager stm, string id)
    {
        if (id.StartsWith("smg_"))     return stm.smgUnlocked;
        if (id.StartsWith("rifle_"))   return stm.rifleUnlocked;
        if (id.StartsWith("shotgun_")) return stm.shotgunUnlocked;
        if (id.StartsWith("sniper_"))  return stm.sniperUnlocked;
        return true;
    }

    static readonly string[] Roman = { "I", "II", "III", "IV", "V" };

    // Name of the previous tier that must be bought first, or null if nothing is missing
    static string MissingPrereq(SkillTreeManager stm, string id)
    {
        if (PrevTierMissing(id, "armor_pierce_",   stm.armorPierceTier,   out int t)) return "Armor Pierce " + Rom
      an[t - 2];
        if (PrevTierMissing(id, "grenade_radius_", stm.grenadeRadiusTier, out t))     return "Blast Radius " + Rom
      an[t - 2];
        if (PrevTierMissing(id, "grenade_damage_", stm.grenadeDamageTier, out t))     return "Grenade Power " + Ro
      man[t - 2];
        if (PrevTierMissing(id, "speed_loader_",   stm.speedLoaderTier,   out t))     return "Speed Loader " + Rom
      an[t - 2];
        if (id == "smg_drum_mag" && !stm.smgExtendedMagUnlocked) return "Extended Mag";
        if (id == "double_pts_skill" && !stm.pointsDropsUnlocked) return "Points Drops";
        if (id == "power_up_plus" && !stm.damageDropsUnlocked)    return "Damage Drops";
        if (id == "double_drop" && !stm.grenadeDropsUnlocked)     return "Grenade Drops";
        return null;
    }

    static bool PrevTierMissing(string id, string prefix, int ownedTier, out int tier)
    {
        tier = 0;
        if (!id.StartsWith(prefix)) return false;
        tier = int.Parse(id[id.Length - 1].ToString());
        return tier > 1 && ownedTier < tier - 1;
    }

    static string RequiredWeaponName(string id)
    {
        if (id.StartsWith("smg_"))     return "SMG";
        if (id.StartsWith("rifle_"))   return "Rifle";
        if (id.StartsWith("shotgun_")) return "Shotgun";
        if (id.StartsWith("sniper_"))  return "Sniper";
        return "";
    }

    public void RefreshAll()
    {
        var stm = SkillTreeManager.Instance;
        if (stm == null) return;

        if (pointsText != null)
            pointsText.text = "Skill Points: " + stm.skillPoints;
        if (autoOpenToggle != null && GameManager.Instance != null && GameManager.Instance.settings != null)
            autoOpenToggle.SetValueWithoutNotify(GameManager.Instance.settings.autoOpenSkillStore);

        var wm = FindFirstObjectByType<WaveManager>();
        int currentWave = wm != null ? wm.currentWaveIndex : 0;

        foreach (var kvp in NodeData)
        {
            string id = kvp.Key;
            int requiredWave = kvp.Value.wave;
            int cost = kvp.Value.cost;


            var node = root.Q<VisualElement>("node-" + id);
            if (node == null) continue;

            bool unlocked = IsUnlocked(stm, id);
            string prereq = MissingPrereq(stm, id);
            bool available = (!WaveRequirementsEnabled || currentWave >= requiredWave) && WeaponOwned(stm, id) && 
      prereq == null;
            bool canAfford = stm.skillPoints >= cost;

            node.EnableInClassList("node--unlocked", unlocked);
            node.EnableInClassList("node--locked", !available);

            var labels = node.Query<Label>(className: "node-cost").ToList();
            if (labels.Count > 0)
                labels[0].text = unlocked ? "? Unlocked"
                    : !WeaponOwned(stm, id) ? "Requires " + RequiredWeaponName(id)
                    : prereq != null ? "Requires " + prereq
                    : cost + " pts";

            var btn = node.Q<Button>(className: "unlock-btn");
            if (btn != null)
            {
                btn.SetEnabled(!unlocked && available && canAfford);
                btn.text = unlocked ? "?" : "Unlock";
            }
        }
    }

    bool IsUnlocked(SkillTreeManager stm, string id)
    {
        if (id == "smg")              return stm.smgUnlocked;
        if (id == "rifle")            return stm.rifleUnlocked;
        if (id == "shotgun")          return stm.shotgunUnlocked;
        if (id == "sniper")           return stm.sniperUnlocked;
        if (id == "extra_ammo")       return stm.extraAmmoUnlocked;
        if (id == "fast_reload")      return stm.fastReloadUnlocked;
        if (id == "headshot_bonus")   return stm.headshotBonusUnlocked;
        if (id == "extra_grenade")    return stm.extraGrenadeUnlocked;
        if (id == "kill_streak_plus") return stm.killStreakPlusUnlocked;
        if (id == "armor_pierce_1")   return stm.armorPierceTier >= 1;
        if (id == "armor_pierce_2")   return stm.armorPierceTier >= 2;
        if (id == "armor_pierce_3")   return stm.armorPierceTier >= 3;
        if (id == "grenade_damage_1") return stm.grenadeDamageTier >= 1;
        if (id == "grenade_damage_2") return stm.grenadeDamageTier >= 2;
        if (id == "grenade_damage_3") return stm.grenadeDamageTier >= 3;
        if (id == "grenade_radius_1") return stm.grenadeRadiusTier >= 1;
        if (id == "grenade_radius_2") return stm.grenadeRadiusTier >= 2;
        if (id == "grenade_radius_3") return stm.grenadeRadiusTier >= 3;
        if (id == "grenade_radius_4") return stm.grenadeRadiusTier >= 4;
        if (id == "grenade_radius_5") return stm.grenadeRadiusTier >= 5;
        if (id == "alien_bounty")     return stm.alienBountyUnlocked;
        if (id == "damage_drops")     return stm.damageDropsUnlocked;
        if (id == "grenade_drops")    return stm.grenadeDropsUnlocked;
        if (id == "double_drop")      return stm.doubleDropUnlocked;
        if (id == "power_up_plus")    return stm.powerUpPlusUnlocked;
        if (id == "multi_kill_bonus") return stm.multiKillBonusUnlocked;
        if (id == "double_pts_skill") return stm.doublePointsSkillUnlocked;
        if (id == "points_drops")     return stm.pointsDropsUnlocked;
        if (id == "hollow_point")    return stm.hollowPointUnlocked;
        if (id == "hair_trigger")    return stm.hairTriggerUnlocked;
        if (id == "extended_mag")    return stm.extendedMagUnlocked;
        if (id == "quick_draw")      return stm.quickDrawUnlocked;
        if (id == "speed_loader_1")  return stm.speedLoaderTier >= 1;
        if (id == "speed_loader_2")  return stm.speedLoaderTier >= 2;
        if (id == "speed_loader_3")  return stm.speedLoaderTier >= 3;
        if (id == "smg_extended_mag")    return stm.smgExtendedMagUnlocked;
        if (id == "smg_drum_mag")        return stm.smgDrumMagUnlocked;
        if (id == "rifle_ap_rounds")     return stm.rifleAPRoundsUnlocked;
        if (id == "rifle_heavy_barrel")  return stm.rifleHeavyBarrelUnlocked;
        if (id == "shotgun_slugs")       return stm.shotgunSlugsUnlocked;
        if (id == "sniper_incendiary")   return stm.sniperIncendiaryUnlocked;
        if (id == "sniper_extended_mag") return stm.sniperExtendedMagUnlocked;
        return false;
    }
}`,
      },
      {
        id: "Scripts__SkillNode",
        path: "Scripts\\SkillNode.cs",
        name: "SkillNode.cs",
        description: `ScriptableObject (or plain data class) holding a skill node's id, display name, description, icon, cost, wave unlock requirement, and dependency list. Read by SkillTreeManager and SkillTreeUI.`,
        code: `using UnityEngine;

public class SkillNode : MonoBehaviour
{
    public string skillId;
    public string skillName;
    [TextArea] public string description;
    public int cost = 2;
    public bool isWeapon = false;
    public bool isUnlocked = false;
    public int requiredWave = 0;

    public bool IsAvailable()
    {
        if (isUnlocked) return false;
        var wm = FindFirstObjectByType<WaveManager>();
        int currentWave = wm != null ? wm.currentWaveIndex : 0;
        return currentWave >= requiredWave;
    }
}`,
      },
      {
        id: "Scripts__SkillNodeButton",
        path: "Scripts\\SkillNodeButton.cs",
        name: "SkillNodeButton.cs",
        description: `Legacy UGUI button for a skill node in the old skill-tree UI. Mostly replaced by SkillTreeUI's UI Toolkit implementation but retained for reference.`,
        code: `using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class SkillNodeButton : MonoBehaviour
{
    [Header("Node Data")]
    public SkillNode node;

    [Header("UI References")]
    public Button button;
    public TextMeshProUGUI nameText;
    public TextMeshProUGUI descText;
    public TextMeshProUGUI costText;
    public Image background;

    [Header("Colors")]
    public Color lockedColor   = new Color(0.1f, 0.1f, 0.15f);
    public Color availableColor = new Color(0.1f, 0.1f, 0.2f);
    public Color unlockedColor = new Color(0.1f, 0.18f, 0.1f);

    void Awake()
    {
        if (button != null)
            button.onClick.AddListener(OnClick);
    }

    void OnClick()
    {
        if (node == null || SkillTreeManager.Instance == null) return;
        if (SkillTreeManager.Instance.TryUnlock(node))
        {
            Refresh();
            if (SkillTreeUI.Instance != null)
                SkillTreeUI.Instance.RefreshAll();
        }
    }

    public void Refresh()
    {
        if (node == null) return;

        if (nameText != null) nameText.text = node.skillName;
        if (descText != null) descText.text = node.description;

        bool available = node.IsAvailable();
        bool unlocked  = node.isUnlocked;
        bool canAfford = SkillTreeManager.Instance != null && SkillTreeManager.Instance.skillPoints >= node.cost;

        if (costText != null)
            costText.text = unlocked ? "?" : node.cost + " pts";

        if (background != null)
            background.color = unlocked ? unlockedColor : available ? availableColor : lockedColor;

        if (button != null)
            button.interactable = available && !unlocked && canAfford;
    }
}`,
      },
      {
        id: "Scripts__PlayerSkill",
        path: "Scripts\\PlayerSkill.cs",
        name: "PlayerSkill.cs",
        description: `Tracks the player's cumulative kill count for the Hardcore Aim mode's progression: AimMultiplier (tighter base spread per kill tier) and BreathBonus (longer breath-hold per tier). Values are read by RaycastWeapon and BreathUI.`,
        code: `using UnityEngine;

public class PlayerSkill : MonoBehaviour
{
    public static PlayerSkill Instance { get; private set; }

    [Header("Progression")]
    [Tooltip("Total kills required to reach maximum skill")]
    public int killsForMaxSkill = 500;

    [Header("Aim Bonus")]
    [Tooltip("Sway multiplier at zero skill (1 = full sway)")]
    public float aimMultiplierAtZeroSkill = 1f;
    [Tooltip("Sway multiplier at max skill ? 0.3 means 30% of novice sway")]
    public float aimMultiplierAtMaxSkill = 0.3f;

    [Header("Breath Bonus")]
    [Tooltip("Extra seconds added to hold-breath duration at max skill")]
    public float maxBreathBonus = 2f;

    private int totalKills;

    public float SkillLevel    => Mathf.Clamp01((float)totalKills / killsForMaxSkill);
    public float AimMultiplier => Mathf.Lerp(aimMultiplierAtZeroSkill, aimMultiplierAtMaxSkill, SkillLevel);
    public float BreathBonus   => Mathf.Lerp(0f, maxBreathBonus, SkillLevel);
    public int   TotalKills    => totalKills;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
        totalKills = PlayerPrefs.GetInt("Skill_TotalKills", 0);
    }

    public void RegisterKill()
    {
        totalKills++;
        // Writing to disk on every kill can hitch; it is flushed below and when Unity quits
        PlayerPrefs.SetInt("Skill_TotalKills", totalKills);
    }

    void OnApplicationPause(bool paused) { if (paused) PlayerPrefs.Save(); }
    void OnDestroy() { if (Instance == this) PlayerPrefs.Save(); }

    public void SetKills(int kills)
    {
        totalKills = Mathf.Max(0, kills);
        PlayerPrefs.SetInt("Skill_TotalKills", totalKills);
    }

    public void ResetKills()
    {
        totalKills = 0;
        PlayerPrefs.SetInt("Skill_TotalKills", 0);
        PlayerPrefs.Save();
    }
}`,
      },
      {
        id: "Scripts__SkillUI",
        path: "Scripts\\SkillUI.cs",
        name: "SkillUI.cs",
        description: `Small UI panel that shows the player's current skill-point balance and the number of skills unlocked, refreshed by SkillTreeManager events.`,
        code: `using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class SkillUI : MonoBehaviour
{
    [Header("References")]
    public TextMeshProUGUI rankLabel;
    public TextMeshProUGUI progressLabel;
    public Slider fillBar;
    private Image fillImage;

    static readonly (float threshold, string name, Color color)[] Ranks = new[]
    {
        (0.00f, "Noob",     new Color(0.85f, 0.15f, 0.15f)),
        (0.10f, "Rookie",   new Color(0.90f, 0.50f, 0.10f)),
        (0.25f, "Soldier",  new Color(0.90f, 0.85f, 0.10f)),
        (0.45f, "Veteran",  new Color(0.20f, 0.80f, 0.25f)),
        (0.65f, "Pro",      new Color(0.10f, 0.65f, 0.95f)),
        (0.85f, "Expert",   new Color(0.95f, 0.80f, 0.10f)),
    };

    void Start()
    {
        if (fillBar != null && fillBar.fillRect != null)
            fillImage = fillBar.fillRect.GetComponent<Image>();
    }

    void Update()
    {
        if (PlayerSkill.Instance == null) return;

        bool hardcore = GameManager.Instance != null
                     && GameManager.Instance.settings != null
                     && GameManager.Instance.settings.hardcoreAim;

        if (fillBar    != null) fillBar.gameObject.SetActive(hardcore);
        if (rankLabel  != null) rankLabel.gameObject.SetActive(hardcore);
        if (progressLabel != null) progressLabel.gameObject.SetActive(hardcore);
        if (!hardcore) return;

        float skill = PlayerSkill.Instance.SkillLevel;

        // Determine current rank
        var rank = Ranks[0];
        for (int i = Ranks.Length - 1; i >= 0; i--)
        {
            if (skill >= Ranks[i].threshold)
            {
                rank = Ranks[i];
                break;
            }
        }

        if (rankLabel != null)
        {
            rankLabel.text  = rank.name;
            rankLabel.color = rank.color;
        }

        if (progressLabel != null)
            progressLabel.text = PlayerSkill.Instance.TotalKills + " kills";

        if (fillBar != null)
            fillBar.value = skill;

        if (fillImage != null)
            fillImage.color = rank.color;
    }
}`,
      },
      {
        id: "Scripts__LevelProgress",
        path: "Scripts\\LevelProgress.cs",
        name: "LevelProgress.cs",
        description: `Tracks per-zone unlock and beaten states, persisted to PlayerPrefs. MapSceneController reads this to decide which map nodes to show as locked, available, or completed.`,
        code: `using UnityEngine;

/// <summary>
/// Tracks which levels are unlocked and the best score per level.
/// Call LevelProgress.CompleteLevel(index, score) when the player wins.
/// </summary>
public static class LevelProgress
{
    const string KEY_UNLOCK = "LP_Unlocked_";
    const string KEY_SCORE  = "LP_Score_";
    const string KEY_BEATEN = "LP_Beaten_";
    const string KEY_LAST   = "LP_Last_";

    public static bool IsUnlocked(int levelIndex)
    {
        if (levelIndex == 0) return true;
        return PlayerPrefs.GetInt(KEY_UNLOCK + levelIndex, 0) == 1;
    }

    public static bool IsBeaten(int levelIndex)
    {
        return PlayerPrefs.GetInt(KEY_BEATEN + levelIndex, 0) == 1;
    }

    public static int BestScore(int levelIndex)
    {
        return PlayerPrefs.GetInt(KEY_SCORE + levelIndex, 0);
    }

    public static int LastScore(int levelIndex)
    {
        return PlayerPrefs.GetInt(KEY_LAST + levelIndex, 0);
    }

    public static void SaveLastScore(int levelIndex, int score)
    {
        PlayerPrefs.SetInt(KEY_LAST + levelIndex, score);
        PlayerPrefs.Save();
    }

    /// <summary>Call this when the player beats levelIndex to unlock the next and save score.</summary>
    public static void CompleteLevel(int levelIndex, int score)
    {
        PlayerPrefs.SetInt(KEY_BEATEN + levelIndex, 1);

        // Keep best score
        int prev = PlayerPrefs.GetInt(KEY_SCORE + levelIndex, 0);
        if (score > prev)
            PlayerPrefs.SetInt(KEY_SCORE + levelIndex, score);

        // Unlock next level
        PlayerPrefs.SetInt(KEY_UNLOCK + (levelIndex + 1), 1);
        PlayerPrefs.Save();
    }

    public static void UnlockAll(int count)
    {
        for (int i = 0; i < count; i++)
            PlayerPrefs.SetInt(KEY_UNLOCK + i, 1);
        PlayerPrefs.Save();
    }

    public static void ResetAll()
    {
        for (int i = 0; i < 10; i++)
        {
            PlayerPrefs.DeleteKey(KEY_UNLOCK + i);
            PlayerPrefs.DeleteKey(KEY_BEATEN + i);
            PlayerPrefs.DeleteKey(KEY_SCORE  + i);
            PlayerPrefs.DeleteKey(KEY_LAST   + i);
        }
        PlayerPrefs.Save();
    }
}`,
      },
      {
        id: "Scripts__PowerUpManager",
        path: "Scripts\\PowerUpManager.cs",
        name: "PowerUpManager.cs",
        description: `Singleton that manages active power-up timers (Double Damage, Double Points). Provides IsDoubleActive() query methods used by GameManager and RaycastWeapon to apply the respective multipliers.`,
        code: `using System.Collections;
using UnityEngine;

public class PowerUpManager : MonoBehaviour
{
    public static PowerUpManager Instance;

    [Header("Double Damage")]
    public float doubleDamageDuration = 15f;
    public float doubleDamageMultiplier = 2f;

    [Header("Double Points")]
    public float doublePointsDuration = 15f;

    private bool doubleDamageActive = false;
    private bool doublePointsActive = false;
    private Coroutine doubleDamageCoroutine;
    private Coroutine doublePointsCoroutine;

    public bool DoubleDamageActive => doubleDamageActive;
    public bool DoublePointsActive => doublePointsActive;

    void Awake() => Instance = this;

    public void ActivateDoubleDamage()
    {
        Narrator.SayNow("double_damage");
        if (doubleDamageCoroutine != null) StopCoroutine(doubleDamageCoroutine);
        doubleDamageCoroutine = StartCoroutine(DoubleDamageRoutine());
    }

    public void ActivateDoublePoints()
    {
        Narrator.SayNow("double_points");
        if (doublePointsCoroutine != null) StopCoroutine(doublePointsCoroutine);
        doublePointsCoroutine = StartCoroutine(DoublePointsRoutine());
    }

    public void CancelAll()
    {
        if (doubleDamageCoroutine != null) { StopCoroutine(doubleDamageCoroutine); doubleDamageCoroutine = null; }
        if (doublePointsCoroutine != null) { StopCoroutine(doublePointsCoroutine); doublePointsCoroutine = null; }
        doubleDamageActive = false;
        doublePointsActive = false;
    }

    IEnumerator DoubleDamageRoutine()
    {
        doubleDamageActive = true;
        WavePopup popup = Object.FindFirstObjectByType<WavePopup>();
        if (popup != null) popup.ShowMessage("DOUBLE DAMAGE!");

        float duration = doubleDamageDuration;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.powerUpPlusUnlocked)
            duration *= SkillTreeManager.Instance.doubleDamageDurationMult;
        yield return new WaitForSeconds(duration);

        doubleDamageActive = false;
        if (popup != null) popup.ShowMessage("Double Damage ended.");
        doubleDamageCoroutine = null;
    }

    IEnumerator DoublePointsRoutine()
    {
        doublePointsActive = true;
        WavePopup popup = Object.FindFirstObjectByType<WavePopup>();
        if (popup != null) popup.ShowMessage("DOUBLE POINTS!");

        float duration = doublePointsDuration;
        if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.doublePointsSkillUnlocked)
            duration *= SkillTreeManager.Instance.doublePointsDurationMult;
        yield return new WaitForSeconds(duration);

        doublePointsActive = false;
        if (popup != null) popup.ShowMessage("Double Points ended.");
        doublePointsCoroutine = null;
    }
}`,
      },
      {
        id: "Scripts__DoubleDamageCrate",
        path: "Scripts\\DoubleDamageCrate.cs",
        name: "DoubleDamageCrate.cs",
        description: `Power-up crate that grants the Double Damage buff for a timed duration, doubling the weapon damage multiplier in GameManager. Plays a pickup animation and destroys itself.`,
        code: `using UnityEngine;
using UnityEngine.Audio;

public class DoubleDamageCrate : MonoBehaviour
{
    public GameObject collectEffect;
    public AudioClip pickupSound;
    public float pickupVolume = 1f;
    public AudioMixerGroup sfxGroup;

    private bool collected = false;

    public void OnShot()
    {
        if (collected) return;
        collected = true;

#if MULTI_BUILD
        // Co-op: the host tells both players, so it is not activated here as well
        bool sharedCrate = GetComponentInParent<Mirror.NetworkIdentity>() != null
            && (Mirror.NetworkServer.active || Mirror.NetworkClient.active) && MultiGameManager.Instance != null;
        if (sharedCrate) MultiGameManager.Instance.CmdPowerUp(false);
        else
#endif
        if (PowerUpManager.Instance != null)
            PowerUpManager.Instance.ActivateDoubleDamage();

        if (collectEffect != null)
            Instantiate(collectEffect, transform.position, Quaternion.identity);

        PlayPickupSound();
#if MULTI_BUILD
        // Shared crate: hide it here at once, then the host removes it for everyone
        var identity = GetComponentInParent<Mirror.NetworkIdentity>();
        if (identity != null && (Mirror.NetworkServer.active || Mirror.NetworkClient.active) && MultiGameManager.I
      nstance != null)
        {
            identity.gameObject.SetActive(false);
            MultiGameManager.Instance.CmdDestroyObject(identity);
            return;
        }
#endif
        Destroy(gameObject);
    }

    void PlayPickupSound()
    {
        if (pickupSound == null) return;
        GameObject audio = new GameObject("PowerUpPickupAudio");
        audio.transform.position = transform.position;
        AudioSource src = audio.AddComponent<AudioSource>();
        src.clip = pickupSound;
        src.volume = pickupVolume;
        src.spatialBlend = 1f;
        if (sfxGroup != null) src.outputAudioMixerGroup = sfxGroup;
        src.Play();
        Destroy(audio, pickupSound.length);
    }
}`,
      },
      {
        id: "Scripts__DoublePointsCrate",
        path: "Scripts\\DoublePointsCrate.cs",
        name: "DoublePointsCrate.cs",
        description: `Power-up crate that grants the Double Points buff, doubling kill-score additions in GameManager for a timed duration. Mirrors DoubleDamageCrate's pickup flow.`,
        code: `using UnityEngine;
using UnityEngine.Audio;

public class DoublePointsCrate : MonoBehaviour
{
    public GameObject collectEffect;
    public AudioClip pickupSound;
    public float pickupVolume = 1f;
    public AudioMixerGroup sfxGroup;

    private bool collected = false;

    public void OnShot()
    {
        if (collected) return;
        collected = true;

#if MULTI_BUILD
        // Co-op: the host tells both players, so it is not activated here as well
        bool sharedCrate = GetComponentInParent<Mirror.NetworkIdentity>() != null
            && (Mirror.NetworkServer.active || Mirror.NetworkClient.active) && MultiGameManager.Instance != null;
        if (sharedCrate) MultiGameManager.Instance.CmdPowerUp(true);
        else
#endif
        if (PowerUpManager.Instance != null)
            PowerUpManager.Instance.ActivateDoublePoints();

        if (collectEffect != null)
            Instantiate(collectEffect, transform.position, Quaternion.identity);

        PlayPickupSound();
#if MULTI_BUILD
        // Shared crate: hide it here at once, then the host removes it for everyone
        var identity = GetComponentInParent<Mirror.NetworkIdentity>();
        if (identity != null && (Mirror.NetworkServer.active || Mirror.NetworkClient.active) && MultiGameManager.I
      nstance != null)
        {
            identity.gameObject.SetActive(false);
            MultiGameManager.Instance.CmdDestroyObject(identity);
            return;
        }
#endif
        Destroy(gameObject);
    }

    void PlayPickupSound()
    {
        if (pickupSound == null) return;
        GameObject audio = new GameObject("PowerUpPickupAudio");
        audio.transform.position = transform.position;
        AudioSource src = audio.AddComponent<AudioSource>();
        src.clip = pickupSound;
        src.volume = pickupVolume;
        src.spatialBlend = 1f;
        if (sfxGroup != null) src.outputAudioMixerGroup = sfxGroup;
        src.Play();
        Destroy(audio, pickupSound.length);
    }
}`,
      },
    ],
  },
  {
    name: "HUD & UI",
    scripts: [
      {
        id: "Scripts__HUDManager",
        path: "Scripts\\HUDManager.cs",
        name: "HUDManager.cs",
        description: `Main UI Toolkit HUD manager. Queries all visual elements by name on start, then updates them reactively: animated health bar fill, ammo counter, grenade indicator, wave/score labels, power-up badge CSS classes, weapon slot icons, combo/streak popups, and KB vs controller hint icons.`,
        code: `using System.Collections;
using UnityEngine;
using UnityEngine.UIElements;

public class HUDManager : MonoBehaviour
{
    public static HUDManager Instance;

    [SerializeField] private UIDocument uiDocument;

    [Header("Popup")]
    public float popupFadeIn  = 0.3f;
    public float popupHold    = 1.5f;
    public float popupFadeOut = 0.4f;

    private Label ammoLabel;
    private Label scoreLabel;
    private Label grenadeLabel;
    private Label accuracyLabel;
    private Label waveLabel;
    private int _shownWave = -1;
    private int _shownWaveTotal = -1;
#if MULTI_BUILD
    private int _shownMultiScore = -1;
#endif
    private VisualElement skillPointsBlock;
    private Label skillPointsLabel;
    private int _shownSkillPoints = -1;
    private Label doubleDamageLabel;
    private Label doublePointsLabel;
    private bool _doubleDamageWasActive;
    private bool _doublePointsWasActive;
    private Label healthLabel;
    private VisualElement healthBarFill;
    private VisualElement healthBarContainer;
    private VisualElement popupContainer;
    private Label popupLabel;
    private VisualElement[] weaponSlots = new VisualElement[5];
    private VisualElement controlsKb;
    private VisualElement controlsPad;
    private bool _wasUsingController;

    private float currentFillWidth = 1f;
    private Coroutine drainCoroutine;
    private Coroutine hideCoroutine;
    private Coroutine popupCoroutine;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    void Start()
    {
        if (uiDocument == null) uiDocument = GetComponent<UIDocument>();
        var root = uiDocument.rootVisualElement;

        ammoLabel           = root.Q<Label>("ammo-text");
        scoreLabel          = root.Q<Label>("score-text");
        grenadeLabel        = root.Q<Label>("grenade-text");
        accuracyLabel       = root.Q<Label>("accuracy-text");
        waveLabel           = root.Q<Label>("wave-text");
        doubleDamageLabel   = root.Q<Label>("double-damage-text");
        doublePointsLabel   = root.Q<Label>("double-points-text");
        healthLabel         = root.Q<Label>("health-label");
        healthBarFill       = root.Q<VisualElement>("health-bar-fill");
        healthBarContainer  = root.Q<VisualElement>("health-bar-container");
        popupContainer      = root.Q<VisualElement>("popup-container");
        popupLabel          = root.Q<Label>("popup-text");

        if (healthBarContainer != null)
            healthBarContainer.style.display = DisplayStyle.None;
        if (popupContainer != null)
            popupContainer.style.opacity = 0f;

        for (int i = 0; i < 5; i++)
            weaponSlots[i] = root.Q<VisualElement>("weapon-slot-" + i);

        controlsKb  = root.Q<VisualElement>("controls-kb");
        controlsPad = root.Q<VisualElement>("controls-pad");

        if (WeaponManager.Instance != null) WeaponManager.Instance.NotifyHUD();

        root.panel.visualTree.RegisterCallback<KeyDownEvent>(e =>
        {
            if (e.keyCode == KeyCode.Tab) { e.StopPropagation(); }
        }, TrickleDown.TrickleDown);

        gameObject.AddComponent<PauseMenu>().Init(root);
        gameObject.AddComponent<Narrator>().Init(root);
    }

    void Update()
    {
        bool pad = PlayerInput.Instance != null && PlayerInput.Instance.IsUsingController;
        if (pad != _wasUsingController)
        {
            _wasUsingController = pad;
            if (controlsKb  != null) controlsKb.style.display  = pad ? DisplayStyle.None : DisplayStyle.Flex;
            if (controlsPad != null) controlsPad.style.display = pad ? DisplayStyle.Flex : DisplayStyle.None;
        }

        if (accuracyLabel != null && GameManager.Instance != null)
            accuracyLabel.text = GameManager.Instance.Accuracy.ToString("F1") + "%";

        var wm = WaveManager.Instance;
        if (waveLabel != null && wm != null && (wm.DisplayWave != _shownWave || wm.waves.Count != _shownWaveTotal)
      )
        {
            _shownWave = wm.DisplayWave;
            _shownWaveTotal = wm.waves.Count;
            waveLabel.text = _shownWave + " / " + _shownWaveTotal;
        }

        // Skill points: your own in solo, the shared pool in co-op
        if (skillPointsLabel == null && waveLabel != null)
        {
            var hudRoot = waveLabel.panel != null ? waveLabel.panel.visualTree : null;
            if (hudRoot != null)
            {
                skillPointsBlock = hudRoot.Q<VisualElement>("skill-points-block");
                skillPointsLabel = hudRoot.Q<Label>("skill-points-text");
                if (skillPointsBlock != null) skillPointsBlock.style.display = DisplayStyle.Flex;
            }
        }
        int skillPts = SkillTreeManager.Instance != null ? SkillTreeManager.Instance.skillPoints : 0;
#if MULTI_BUILD
        if (MultiGameManager.Instance != null) skillPts = MultiGameManager.Instance.sharedSkillPoints;
#endif
        if (skillPointsLabel != null && skillPts != _shownSkillPoints)
        {
            _shownSkillPoints = skillPts;
            skillPointsLabel.text = _shownSkillPoints.ToString();
        }

#if MULTI_BUILD
        // Multiplayer has no GameManager or WaveManager; read the shared values instead
        var mgm = MultiGameManager.Instance;
        if (mgm != null)
        {

            if (mgm.score != _shownMultiScore)
            {
                _shownMultiScore = mgm.score;
                UpdateScore(mgm.score);
            }
            if (accuracyLabel != null)
                accuracyLabel.text = mgm.Accuracy.ToString("F1") + "%";
        }

        var mwm = MultiWaveManager.Instance;
        if (waveLabel != null && mwm != null)
        {
            int wave = Mathf.Max(1, mwm.currentWaveIndex);
            if (wave != _shownWave || mwm.waves.Count != _shownWaveTotal)
            {
                _shownWave = wave;
                _shownWaveTotal = mwm.waves.Count;
                waveLabel.text = _shownWave + " / " + _shownWaveTotal;
            }
        }
#endif

        bool ddActive  = PowerUpManager.Instance != null && PowerUpManager.Instance.DoubleDamageActive;
        bool dptActive = PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive;

        if (ddActive != _doubleDamageWasActive)
        {
            _doubleDamageWasActive = ddActive;
            doubleDamageLabel?.EnableInClassList("double-damage-badge--active", ddActive);
        }
        if (dptActive != _doublePointsWasActive)
        {
            _doublePointsWasActive = dptActive;
            if (doublePointsLabel != null)
            {
                doublePointsLabel.EnableInClassList("double-damage-badge--active", dptActive);
                doublePointsLabel.EnableInClassList("double-damage-badge--points", dptActive);
            }
        }
    }

    // ?? Popup ??????????????????????????????????????????????????????????

    public void ShowWave(int waveNumber) => ShowMessage("Wave " + waveNumber);

    public void ShowMessage(string message)
    {
        if (popupContainer == null) return;
        if (popupLabel != null) popupLabel.text = message;
        if (popupCoroutine != null) StopCoroutine(popupCoroutine);
        popupCoroutine = StartCoroutine(PopupRoutine());
    }

    IEnumerator PopupRoutine()
    {
        float t = 0f;
        while (t < popupFadeIn)
        {
            t += Time.unscaledDeltaTime;
            popupContainer.style.opacity = Mathf.Lerp(0f, 1f, t / popupFadeIn);
            yield return null;
        }
        popupContainer.style.opacity = 1f;

        yield return new WaitForSecondsRealtime(popupHold);

        t = 0f;
        while (t < popupFadeOut)
        {
            t += Time.unscaledDeltaTime;
            popupContainer.style.opacity = Mathf.Lerp(1f, 0f, t / popupFadeOut);
            yield return null;
        }
        popupContainer.style.opacity = 0f;
        popupCoroutine = null;
    }

    // ?? Weapon slots ???????????????????????????????????????????????????

    public void UpdateWeaponSlots(int activeSlot, bool[] locked)
    {
        for (int i = 0; i < weaponSlots.Length; i++)
        {
            var slot = weaponSlots[i];
            if (slot == null) continue;
            bool isLocked = locked != null && i < locked.Length && locked[i];
            slot.EnableInClassList("active", i == activeSlot && !isLocked);
            slot.EnableInClassList("locked", isLocked);
        }
    }

    // ?? Ammo / Grenades ????????????????????????????????????????????????

    public void UpdateAmmo(int current, int max)
    {
        if (ammoLabel != null)
            ammoLabel.text = current + " / " + max;
    }

    public void UpdateGrenades(int current, int max)
    {
        if (grenadeLabel == null) return;
        grenadeLabel.text = current >= max ? "Max" : current.ToString();
    }

    // ?? Score ??????????????????????????????????????????????????????????

    public void UpdateScore(int score)
    {
        if (scoreLabel != null)
            scoreLabel.text = score.ToString("N0");
    }

    // ?? Health bar ?????????????????????????????????????????????????????

    public void ShowZombieHealth(int current, int max)
    {
        ShowBar("Zombie: " + Mathf.Max(current, 0) + " / " + max, (float)current / max, false, false);
        ScheduleHide(2f);
    }

    public void ShowUFOHealth(int current, int max)
    {
        ShowBar("UFO: " + Mathf.Max(current, 0) + " / " + max, (float)Mathf.Max(current, 0) / max, true, false);
    }

    public void ShowHelmetHit()
    {
        ShowBar("HELMET", 1f, false, true);
        ScheduleHide(1f);
    }

    public void HideHealthBar()
    {
        if (hideCoroutine != null) { StopCoroutine(hideCoroutine); hideCoroutine = null; }
        if (drainCoroutine != null) { StopCoroutine(drainCoroutine); drainCoroutine = null; }
        if (healthBarContainer != null)
            healthBarContainer.style.display = DisplayStyle.None;
    }

    void ShowBar(string labelText, float fill, bool isUFO, bool isHelmet)
    {
        if (healthBarContainer == null) return;

        if (hideCoroutine != null) { StopCoroutine(hideCoroutine); hideCoroutine = null; }

        healthBarContainer.style.display = DisplayStyle.Flex;
        healthBarContainer.AddToClassList("visible");

        if (healthLabel != null) healthLabel.text = labelText;

        if (healthBarFill != null)
        {
            healthBarFill.EnableInClassList("ufo", isUFO);
            healthBarFill.EnableInClassList("helmet", isHelmet);
            healthBarFill.EnableInClassList("health-bar-fill", true);
        }

        if (drainCoroutine != null) StopCoroutine(drainCoroutine);
        drainCoroutine = StartCoroutine(AnimateFill(fill));
    }

    public void ScheduleHideHealthBar(float delay) => ScheduleHide(delay);

    void ScheduleHide(float delay)
    {
        if (hideCoroutine != null) StopCoroutine(hideCoroutine);
        hideCoroutine = StartCoroutine(HideAfterDelay(delay));
    }

    IEnumerator AnimateFill(float target)
    {
        while (!Mathf.Approximately(currentFillWidth, target))
        {
            currentFillWidth = Mathf.Lerp(currentFillWidth, target, 8f * Time.deltaTime);
            if (Mathf.Abs(currentFillWidth - target) < 0.001f) currentFillWidth = target;
            ApplyFill();
            yield return null;
        }
        drainCoroutine = null;
    }

    void ApplyFill()
    {
        if (healthBarFill == null) return;
        healthBarFill.style.width = new StyleLength(new Length(currentFillWidth * 100f, LengthUnit.Percent));
    }

    IEnumerator HideAfterDelay(float delay)
    {
        yield return new WaitForSeconds(delay);
        if (healthBarContainer != null)
            healthBarContainer.style.display = DisplayStyle.None;
        hideCoroutine = null;
    }
}`,
      },
      {
        id: "Scripts__UIManager",
        path: "Scripts\\UIManager.cs",
        name: "UIManager.cs",
        description: `Legacy UGUI manager for the in-game end screen. Builds the final score display procedurally in code, runs a zombie health bar drain animation, and handles the power-up vignette fade effect.`,
        code: `using System.Collections;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;

public class UIManager : MonoBehaviour
{
    public static UIManager Instance;

    public GameObject finalScorePanel;
    public TMPro.TextMeshProUGUI finalScoreText;

    [Tooltip("The first button focused when the end screen appears (e.g. Play Again)")]
    public Button finalScoreFirstButton;

    [Header("Hide On Game Over")]
    [Tooltip("Parent GameObject that holds all weapon models")]
    public GameObject weaponRoot;
    [Tooltip("The AimReticle component in the scene")]
    public AimReticle aimReticle;

    [Header("Score")]
    public TMPro.TextMeshProUGUI scoreText;

    [Header("Power-Up Vignette")]
    public Image powerUpVignette;
    public float vignetteFadeSpeed = 3f;
    private float vignetteTargetAlpha = 0f;

    [Header("Zombie Health Bar")]
    public GameObject zombieHealthBar;
    public Slider zombieHealthSlider;
    public TMPro.TextMeshProUGUI zombieHealthText;
    public Image healthBarFill; // drag the Fill image of the slider here

    private Coroutine hideBarCoroutine;
    private Coroutine flashCoroutine;
    private Coroutine drainCoroutine;
    private Coroutine fadeBarCoroutine;
    private Color defaultFillColor;
    private ZombieHealth currentZombie;
    private CanvasGroup healthBarCanvasGroup;

    [Header("Health Bar Drain")]
    public float drainSpeed = 8f;

    void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this;
        if (healthBarFill != null)
            defaultFillColor = healthBarFill.color;
        if (zombieHealthBar != null)
        {
            healthBarCanvasGroup = zombieHealthBar.GetComponent<CanvasGroup>();
            if (healthBarCanvasGroup == null)
                healthBarCanvasGroup = zombieHealthBar.AddComponent<CanvasGroup>();
        }
    }

    public void ShowDemoEnd()
    {
        finalScorePanel.SetActive(true);

        finalScoreText.text =
            "DEMO COMPLETE!\\n\\n" +
            "You've reached the end of the teaser.\\n\\n" +
            "Zombies Killed: " + GameManager.Instance.zombiesKilled + "\\n" +
            "Shots Fired: " + GameManager.Instance.shotsFired + "\\n" +
            "Accuracy: " + GameManager.Instance.Accuracy.ToString("F1") + "%\\n\\n" +
            "Wishlist the full game for more waves!";

        if (weaponRoot != null) weaponRoot.SetActive(false);
        if (aimReticle != null) aimReticle.enabled = false;

        if (finalScoreFirstButton != null)
            EventSystem.current.SetSelectedGameObject(finalScoreFirstButton.gameObject);
    }

    public void ShowFinalScore(bool playerWon)
    {
        WaveManager waveManager = FindFirstObjectByType<WaveManager>();
        int wavesCompleted = waveManager != null ? (playerWon ? waveManager.currentWaveIndex : waveManager.current
      WaveIndex - 1) : 0;
        int totalWaves = waveManager != null ? waveManager.waves.Count : 0;

        // Hide weapon and reticle
        if (weaponRoot != null) weaponRoot.SetActive(false);
        if (aimReticle != null) aimReticle.enabled = false;

        BuildEndScreen(playerWon, wavesCompleted, totalWaves);

        if (playerWon)
            StartCoroutine(AutoReturnToMap(10f));
    }

    // ?? End screen (same look as the co-op one) ??????????????????????????????

    private GameObject _endScreen;
    private float _endShownAt;
    private Image _mapButton;
    private Image _againButton;
    static readonly Color EndButtonColor = new Color(0.15f, 0.15f, 0.15f, 0.95f);
    static readonly Color EndButtonHover = new Color(0.45f, 0.35f, 0.1f, 1f);

    void BuildEndScreen(bool playerWon, int wavesDone, int wavesTotal)
    {
        if (_endScreen != null) Destroy(_endScreen);
        _endShownAt = Time.unscaledTime;

        _endScreen = new GameObject("EndScreen");
        _endScreen.transform.SetParent(transform, false);
        var canvas = _endScreen.AddComponent<Canvas>();
        canvas.renderMode = RenderMode.ScreenSpaceOverlay;
        canvas.sortingOrder = 400;
        var scaler = _endScreen.AddComponent<CanvasScaler>();
        scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1920f, 1080f);

        var dim = new GameObject("Dim");
        dim.transform.SetParent(_endScreen.transform, false);
        var dimImg = dim.AddComponent<Image>();
        dimImg.color = new Color(0f, 0f, 0f, 0.8f);
        dimImg.raycastTarget = false;
        EndStretch(dim.GetComponent<RectTransform>());

        var gm = GameManager.Instance;
        AddEndText(playerWon ? "YOU WIN!" : "GAME OVER", 110, FontStyle.Bold,
            playerWon ? new Color(0.5f, 1f, 0.5f) : new Color(1f, 0.3f, 0.3f), 300f);
        AddEndText(
            "Score: " + gm.score.ToString("N0") + "\\n\\n" +
            "Waves Completed: " + wavesDone + " / " + wavesTotal + "\\n" +
            "Zombies Killed: " + gm.zombiesKilled + "\\n" +
            "Shots Fired: " + gm.shotsFired + "\\n" +
            "Accuracy: " + gm.Accuracy.ToString("F1") + "%",
            48, FontStyle.Normal, Color.white, 30f);

        _mapButton   = AddEndButton("RETURN TO MAP\\n<size=24>ENTER / A</size>", -330f);
        _againButton = AddEndButton("PLAY AGAIN\\n<size=24>R / X</size>", 330f);
    }

    Image AddEndButton(string label, float x)
    {
        var go = new GameObject("Button");
        go.transform.SetParent(_endScreen.transform, false);
        var img = go.AddComponent<Image>();
        img.color = EndButtonColor;
        img.raycastTarget = false;
        var rect = go.GetComponent<RectTransform>();
        rect.anchorMin = rect.anchorMax = new Vector2(0.5f, 0.5f);
        rect.sizeDelta = new Vector2(560f, 130f);
        rect.anchoredPosition = new Vector2(x, -250f);

        var textGo = new GameObject("Label");
        textGo.transform.SetParent(go.transform, false);
        var text = textGo.AddComponent<Text>();
        text.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        text.supportRichText = true;
        text.text = label;
        text.fontSize = 40;
        text.fontStyle = FontStyle.Bold;
        text.alignment = TextAnchor.MiddleCenter;
        text.color = new Color(1f, 0.85f, 0.3f);
        text.raycastTarget = false;
        EndStretch(textGo.GetComponent<RectTransform>());
        return img;
    }

    void AddEndText(string content, int size, FontStyle style, Color color, float y)
    {
        var go = new GameObject("Text");
        go.transform.SetParent(_endScreen.transform, false);
        var text = go.AddComponent<Text>();
        text.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        text.text = content;
        text.fontSize = size;
        text.fontStyle = style;
        text.alignment = TextAnchor.MiddleCenter;
        text.color = color;
        text.raycastTarget = false;
        text.horizontalOverflow = HorizontalWrapMode.Overflow;
        text.verticalOverflow = VerticalWrapMode.Overflow;
        var rect = go.GetComponent<RectTransform>();
        rect.anchorMin = rect.anchorMax = new Vector2(0.5f, 0.5f);
        rect.sizeDelta = new Vector2(1600f, 300f);
        rect.anchoredPosition = new Vector2(0f, y);
    }

    static void EndStretch(RectTransform rect)
    {
        rect.anchorMin = Vector2.zero;
        rect.anchorMax = Vector2.one;
        rect.offsetMin = Vector2.zero;
        rect.offsetMax = Vector2.zero;
    }

    static bool MouseOver(Image button) =>
        button != null && RectTransformUtility.RectangleContainsScreenPoint(button.rectTransform, Input.mousePosit
      ion, null);

    void HandleEndScreen()
    {
        bool overMap   = MouseOver(_mapButton);
        bool overAgain = MouseOver(_againButton);
        if (_mapButton != null)   _mapButton.color   = overMap   ? EndButtonHover : EndButtonColor;
        if (_againButton != null) _againButton.color = overAgain ? EndButtonHover : EndButtonColor;

        if (Time.unscaledTime - _endShownAt < 1f) return;   // don't act on a button held from the fight

        bool click = Input.GetMouseButtonDown(0);
        if (Input.GetKeyDown(KeyCode.Return) || Input.GetKeyDown(KeyCode.KeypadEnter) || Input.GetKeyDown(KeyCode.
      JoystickButton0) || (click && overMap))
        {
            Time.timeScale = 1f;
            Destroy(_endScreen);
            _endScreen = null;
            GameManager.Instance.QuitToMap();
        }
        else if (Input.GetKeyDown(KeyCode.R) || Input.GetKeyDown(KeyCode.JoystickButton2) || (click && overAgain))
        {
            PlayAgain();
        }
    }

    private System.Collections.IEnumerator AutoReturnToMap(float delay)
    {
        float remaining = delay;
        while (remaining > 0f)
        {
            remaining -= Time.unscaledDeltaTime;
            // Optionally update a countdown label here if you add one to the win panel
            yield return null;
        }
        // Already leaving (the player pressed the button) or the credits are rolling: do nothing
        if (ScrollingCredits.Playing) yield break;
        if (GameManager.Instance != null) GameManager.Instance.QuitToMap();
        else UnityEngine.SceneManagement.SceneManager.LoadScene("Map");
    }

    public void PlayAgain()
    {
        StopAllCoroutines();
        if (_endScreen != null) { Destroy(_endScreen); _endScreen = null; }
        if (finalScorePanel != null) finalScorePanel.SetActive(false);

        // Clear focus so it doesn't linger on the hidden button
        EventSystem.current.SetSelectedGameObject(null);

        // Restore weapon and reticle
        if (weaponRoot != null) weaponRoot.SetActive(true);
        if (aimReticle != null) aimReticle.enabled = true;

        GameManager.Instance.ResetGame();

        foreach (var z in GameObject.FindGameObjectsWithTag("Zombie"))
            Destroy(z);

        foreach (var target in GameObject.FindGameObjectsWithTag("Target"))
            Destroy(target);

        var wm = FindFirstObjectByType<WaveManager>();
        if (wm != null) wm.ResetWaves();

        Time.timeScale = 1f;
    }

    public void ShowUFOHealth(int current, int max)
    {
        if (HUDManager.Instance != null) { HUDManager.Instance.ShowUFOHealth(current, max); return; }
        if (zombieHealthBar == null) return;
        if (flashCoroutine != null) { StopCoroutine(flashCoroutine); flashCoroutine = null; }
        currentZombie = null;
        zombieHealthBar.SetActive(true);
        if (healthBarFill != null) healthBarFill.color = Color.cyan;
        if (zombieHealthText != null) zombieHealthText.text = "UFO: " + Mathf.Max(current, 0) + " / " + max;

        float target = (float)Mathf.Max(current, 0) / max;
        if (drainCoroutine != null) StopCoroutine(drainCoroutine);
        drainCoroutine = StartCoroutine(DrainBar(target));
    }

    public void ShowZombieHealth(int current, int max, ZombieHealth zombie = null, int previousHealth = -1)
    {
        if (HUDManager.Instance != null) { HUDManager.Instance.ShowZombieHealth(current, max); return; }
        zombieHealthBar.SetActive(true);

        float target = (float)current / max;

        if (zombie != currentZombie)
        {
            currentZombie = zombie;
            zombieHealthSlider.value = previousHealth >= 0 ? (float)previousHealth / max : 1f;
        }

        if (flashCoroutine != null) { StopCoroutine(flashCoroutine); flashCoroutine = null; }
        if (healthBarFill != null) healthBarFill.color = Color.red;

        if (drainCoroutine != null) StopCoroutine(drainCoroutine);
        drainCoroutine = StartCoroutine(DrainBar(target));

        if (zombieHealthText != null)
            zombieHealthText.text = current + " / " + max;

        if (hideBarCoroutine != null)
            StopCoroutine(hideBarCoroutine);
        hideBarCoroutine = StartCoroutine(HideBarAfterDelay(2f));
    }

    IEnumerator DrainBar(float target)
    {
        while (!Mathf.Approximately(zombieHealthSlider.value, target))
        {
            zombieHealthSlider.value = Mathf.Lerp(zombieHealthSlider.value, target, drainSpeed * Time.deltaTime);
            yield return null;
        }
        zombieHealthSlider.value = target;
    }

    void Update()
    {
        if (_endScreen != null) HandleEndScreen();
        if (powerUpVignette == null) return;
        vignetteTargetAlpha = (PowerUpManager.Instance != null && PowerUpManager.Instance.DoubleDamageActive) ? 0.
      35f : 0f;
        Color c = powerUpVignette.color;
        c.a = Mathf.MoveTowards(c.a, vignetteTargetAlpha, vignetteFadeSpeed * Time.deltaTime);
        powerUpVignette.color = c;
    }

    public void UpdateScore(int score)
    {
        if (HUDManager.Instance != null) { HUDManager.Instance.UpdateScore(score); return; }
        if (scoreText != null)
            scoreText.text = "Score: " + score.ToString("N0");
    }

    public void HideHealthBar()
    {
        if (HUDManager.Instance != null) { HUDManager.Instance.HideHealthBar(); return; }
        if (hideBarCoroutine != null) StopCoroutine(hideBarCoroutine);
        if (drainCoroutine != null) StopCoroutine(drainCoroutine);
        if (fadeBarCoroutine != null) StopCoroutine(fadeBarCoroutine);
        if (zombieHealthBar != null) zombieHealthBar.SetActive(false);
        if (healthBarCanvasGroup != null) healthBarCanvasGroup.alpha = 1f;
    }

    public void FadeOutHealthBar(float delay = 1f)
    {
        if (HUDManager.Instance != null) { HUDManager.Instance.ScheduleHideHealthBar(delay); return; }
        if (fadeBarCoroutine != null) StopCoroutine(fadeBarCoroutine);
        fadeBarCoroutine = StartCoroutine(FadeBarRoutine(delay));
    }

    IEnumerator FadeBarRoutine(float delay)
    {
        yield return new WaitForSeconds(delay);
        if (healthBarCanvasGroup == null) { zombieHealthBar.SetActive(false); yield break; }
        float elapsed = 0f;
        float fadeDuration = 0.5f;
        while (elapsed < fadeDuration)
        {
            healthBarCanvasGroup.alpha = Mathf.Lerp(1f, 0f, elapsed / fadeDuration);
            elapsed += Time.deltaTime;
            yield return null;
        }
        healthBarCanvasGroup.alpha = 0f;
        zombieHealthBar.SetActive(false);
        healthBarCanvasGroup.alpha = 1f;
    }

    IEnumerator HideBarAfterDelay(float delay)
    {
        yield return new WaitForSeconds(delay);
        zombieHealthBar.SetActive(false);
    }

    public void ShowHelmetHit()
    {
        if (HUDManager.Instance != null) { HUDManager.Instance.ShowHelmetHit(); return; }
        if (drainCoroutine != null) { StopCoroutine(drainCoroutine); drainCoroutine = null; }

        if (zombieHealthBar != null) zombieHealthBar.SetActive(true);
        if (zombieHealthSlider != null) zombieHealthSlider.value = 1f;
        if (zombieHealthText != null)
            zombieHealthText.text = "HELMET";

        if (flashCoroutine != null)
            StopCoroutine(flashCoroutine);
        flashCoroutine = StartCoroutine(FlashGreen());

        if (hideBarCoroutine != null)
            StopCoroutine(hideBarCoroutine);
        hideBarCoroutine = StartCoroutine(HideBarAfterDelay(1f));
    }

    IEnumerator FlashGreen()
    {
        if (healthBarFill == null) yield break;

        healthBarFill.color = Color.green;
        yield return new WaitForSeconds(0.2f);
        healthBarFill.color = defaultFillColor;
    }
}`,
      },
      {
        id: "Scripts__PauseMenu",
        path: "Scripts\\PauseMenu.cs",
        name: "PauseMenu.cs",
        description: `Full pause overlay built in UI Toolkit. Contains audio sliders, controller navigation with paged _pageElements arrays, settings integration via SettingsDocument, aim-calibration sliders, and Restart/QuitToMap/Resume with co-op sync support.`,
        code: `using UnityEngine;
using UnityEngine.UIElements;

// Added to the HUD object by HUDManager; the overlay itself lives in HUD.uxml
public class PauseMenu : MonoBehaviour
{
    public static bool IsPaused { get; private set; }

    /// <summary>True while a pause menu is on the HUD (co-op's own escape box then stays out of the way).</summar
      y>
    public static bool Exists { get; private set; }

    private VisualElement overlay;
    private VisualElement mainPanel;
    private VisualElement optionsPanel;
    private VisualElement creditsPanel;
    private Slider masterSlider, sfxSlider, musicSlider, narratorSlider;
    private Label masterLabel, sfxLabel, musicLabel, narratorLabel;
    private Toggle autoSkillToggle, commanderToggle;
    private Slider ctrlCursorSlider, ctrlDeadzoneSlider, ctrlAimCurveSlider, ctrlAimAccelSlider, ctrlAimDecelSlide
      r, ctrlScrollSlider;
    private Label ctrlCursorLabel, ctrlDeadzoneLabel, ctrlAimCurveLabel, ctrlAimAccelLabel, ctrlAimDecelLabel, ctr
      lScrollLabel;
    private Toggle ctrlInvertYToggle, ctrlAimAssistToggle;
    private Slider ctrlAimPullSlider, ctrlAimEscapeSlider;
    private Label  ctrlAimPullLabel,  ctrlAimEscapeLabel;
    private Slider aimCalXSlider, aimCalYSlider;
    private Label  aimCalXLabel,  aimCalYLabel;

    private int   _pauseNavIdx;
    private float _pauseNavCooldown;
    private const float PauseNavDelay = 0.18f;
    private VisualElement[] _pauseElements;
    private VisualElement   _pauseFocused;

    public void Init(VisualElement root)
    {
        overlay = root.Q<VisualElement>("pause-overlay");
        if (overlay == null) { Debug.LogError("PauseMenu: pause-overlay not found in HUD.uxml"); return; }
        overlay.style.display = DisplayStyle.None;
        Exists = true;

        mainPanel    = root.Q<VisualElement>("pause-main");
        optionsPanel = root.Q<VisualElement>("pause-options");

        root.Q<Button>("pause-resume").clicked       += Resume;
        root.Q<Button>("pause-options-btn").clicked  += ShowOptions;
        root.Q<Button>("pause-restart").clicked      += Restart;
        root.Q<Button>("pause-quit").clicked         += QuitToMap;
        root.Q<Button>("pause-options-back").clicked += ShowMain;

        creditsPanel = root.Q<VisualElement>("pause-credits");
        root.Q<Button>("pause-credits-btn").clicked  += ShowCredits;
        root.Q<Button>("pause-credits-back").clicked += ShowMain;
        root.Q<Button>("credits-link-killacosm").clicked +=
            () => Application.OpenURL("https://www.twitch.tv/killacosm");
        root.Q<Button>("credits-link-rjljones").clicked +=
            () => Application.OpenURL("https://www.twitch.tv/rjljones");
        root.Q<Button>("credits-link-mig").clicked +=
            () => Application.OpenURL("https://www.twitch.tv/migcreatesgames");
        root.Q<Button>("credits-link-megateamup").clicked +=
            () => Application.OpenURL("https://www.youtube.com/live/Dhsl5skJUA4?si=vT3Y_v-vpB7JEX_5");
        root.Q<Button>("credits-link-boulean").clicked +=
            () => Application.OpenURL("https://youtu.be/8I7BfLOJEbs?si=jq5xXBYpqQWWOx-2");

        masterSlider   = root.Q<Slider>("vol-master");
        sfxSlider      = root.Q<Slider>("vol-sfx");
        musicSlider    = root.Q<Slider>("vol-music");
        narratorSlider = root.Q<Slider>("vol-narrator");
        masterLabel    = root.Q<Label>("vol-master-label");
        sfxLabel       = root.Q<Label>("vol-sfx-label");
        musicLabel     = root.Q<Label>("vol-music-label");
        narratorLabel  = root.Q<Label>("vol-narrator-label");

        masterSlider.RegisterValueChangedCallback(e => OnVolumeChanged(0, e.newValue));
        sfxSlider.RegisterValueChangedCallback(e => OnVolumeChanged(1, e.newValue));
        musicSlider.RegisterValueChangedCallback(e => OnVolumeChanged(2, e.newValue));
        narratorSlider.RegisterValueChangedCallback(e => OnVolumeChanged(3, e.newValue));

        commanderToggle = root.Q<Toggle>("opt-commander");
        commanderToggle.RegisterValueChangedCallback(e =>
        {
            var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
            if (settings == null) return;
            settings.commanderTips = e.newValue;
            settings.Save();
        });

        autoSkillToggle = root.Q<Toggle>("opt-auto-skill");
        autoSkillToggle.RegisterValueChangedCallback(e =>
        {
            var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
            if (settings == null) return;
            settings.autoOpenSkillStore = e.newValue;
            settings.Save();
        });

        ctrlCursorSlider   = root.Q<Slider>("ctrl-cursor-speed");
        ctrlDeadzoneSlider = root.Q<Slider>("ctrl-deadzone");
        ctrlAimCurveSlider = root.Q<Slider>("ctrl-aim-curve");
        ctrlAimAccelSlider = root.Q<Slider>("ctrl-aim-accel");
        ctrlAimDecelSlider = root.Q<Slider>("ctrl-aim-decel");
        ctrlCursorLabel    = root.Q<Label>("ctrl-cursor-label");
        ctrlDeadzoneLabel  = root.Q<Label>("ctrl-deadzone-label");
        ctrlAimCurveLabel  = root.Q<Label>("ctrl-aim-curve-label");
        ctrlAimAccelLabel  = root.Q<Label>("ctrl-aim-accel-label");
        ctrlAimDecelLabel  = root.Q<Label>("ctrl-aim-decel-label");

        ctrlCursorSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());
        ctrlDeadzoneSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());
        ctrlAimCurveSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());
        ctrlAimAccelSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());
        ctrlAimDecelSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());

        ctrlInvertYToggle = root.Q<Toggle>("ctrl-invert-y");
        ctrlInvertYToggle.RegisterValueChangedCallback(e => OnControllerSettingChanged());

        ctrlAimAssistToggle = root.Q<Toggle>("ctrl-aim-assist");
        ctrlAimAssistToggle.RegisterValueChangedCallback(e => OnControllerSettingChanged());

        ctrlAimPullSlider   = root.Q<Slider>("ctrl-aim-pull");
        ctrlAimPullLabel    = root.Q<Label>("ctrl-aim-pull-label");
        ctrlAimPullSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());

        ctrlAimEscapeSlider = root.Q<Slider>("ctrl-aim-escape");
        ctrlAimEscapeLabel  = root.Q<Label>("ctrl-aim-escape-label");
        ctrlAimEscapeSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());

        ctrlScrollSlider = root.Q<Slider>("ctrl-scroll-speed");
        ctrlScrollLabel  = root.Q<Label>("ctrl-scroll-label");
        ctrlScrollSlider.RegisterValueChangedCallback(e => OnControllerSettingChanged());

        // Player's own aim adjustment, saved on this machine
        aimCalXSlider = root.Q<Slider>("aim-cal-x");
        aimCalYSlider = root.Q<Slider>("aim-cal-y");
        aimCalXLabel  = root.Q<Label>("aim-cal-x-label");
        aimCalYLabel  = root.Q<Label>("aim-cal-y-label");
        aimCalXSlider.SetValueWithoutNotify(AimCalibration.X);
        aimCalYSlider.SetValueWithoutNotify(AimCalibration.Y);
        SetAimCalLabels();
        aimCalXSlider.RegisterValueChangedCallback(e => OnAimCalChanged());
        aimCalYSlider.RegisterValueChangedCallback(e => OnAimCalChanged());

        SyncSlidersFromSettings();

        // The full settings screen (all tabs). Made now so it is ready before the first pause.
        var hudDoc = GetComponent<UIDocument>();
        var ss = PlayerInput.Settings != null ? PlayerInput.Settings
               : (GameManager.Instance != null ? GameManager.Instance.settings : null);
        _settingsDoc = SettingsDocument.CreateInGame(hudDoc != null ? hudDoc.panelSettings : null, ss);
    }

    private SettingsDocument _settingsDoc;
    private bool _settingsWasOpen;

    // Back from the settings screen: show the pause menu again
    void CheckSettingsClosed()
    {
        if (!_settingsWasOpen || _settingsDoc == null || _settingsDoc.IsOpen) return;
        _settingsWasOpen = false;
        overlay.style.display = DisplayStyle.Flex;
        ShowMain();
    }

    void OnAimCalChanged()
    {
        AimCalibration.Set(aimCalXSlider.value, aimCalYSlider.value);
        SetAimCalLabels();
    }

    void SetAimCalLabels()
    {
        // Shown in percent of the screen with one decimal, 0.0 = no adjustment
        aimCalXLabel.text = "Aim Left/Right: " + (aimCalXSlider.value * 100f).ToString("+0.0;-0.0;0.0");
        aimCalYLabel.text = "Aim Up/Down: "    + (aimCalYSlider.value * 100f).ToString("+0.0;-0.0;0.0");
    }

    void SyncSlidersFromSettings()
    {
        var pi = PlayerInput.Instance;
        if (pi == null) return;
        ctrlCursorSlider  .SetValueWithoutNotify(pi.cursorSpeed);
        ctrlDeadzoneSlider.SetValueWithoutNotify(pi.deadzone);
        ctrlAimCurveSlider.SetValueWithoutNotify(pi.aimCurve);
        ctrlAimAccelSlider.SetValueWithoutNotify(pi.aimAcceleration);
        ctrlAimDecelSlider.SetValueWithoutNotify(pi.aimDeceleration);
        ctrlScrollSlider  .SetValueWithoutNotify(pi.scrollSpeed);
        ctrlInvertYToggle .SetValueWithoutNotify(pi.invertY);
        ctrlAimAssistToggle.SetValueWithoutNotify(pi.aimAssist);
        ctrlAimPullSlider  .SetValueWithoutNotify(pi.aimPull);
        ctrlAimEscapeSlider.SetValueWithoutNotify(pi.aimEscapeThreshold);
        SetCtrlLabels(pi.cursorSpeed, pi.deadzone, pi.aimCurve, pi.aimAcceleration, pi.aimDeceleration, pi.scrollS
      peed, pi.aimPull, pi.aimEscapeThreshold);

        var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
        if (settings == null) return;
        masterSlider  .SetValueWithoutNotify(settings.masterVolume);
        sfxSlider     .SetValueWithoutNotify(settings.sfxVolume);
        musicSlider   .SetValueWithoutNotify(settings.musicVolume);
        narratorSlider.SetValueWithoutNotify(settings.narratorVolume);
        SetLabel(masterLabel,   "Master", settings.masterVolume);
        SetLabel(sfxLabel,      "SFX",    settings.sfxVolume);
        SetLabel(musicLabel,    "Music",  settings.musicVolume);
        SetLabel(narratorLabel, "Speech", settings.narratorVolume);
        autoSkillToggle.SetValueWithoutNotify(settings.autoOpenSkillStore);
        commanderToggle.SetValueWithoutNotify(settings.commanderTips);
    }

    void Update()
    {
        if (overlay == null) return;

        // While the settings screen is open it runs everything, including Escape and the controller
        if (_settingsWasOpen && _settingsDoc != null)
        {
            if (_settingsDoc.IsOpen)
            {
                // Escape backs out, unless it was just used to cancel a key rebind
                if (Input.GetKeyDown(KeyCode.Escape) && !_settingsDoc.IsListening
                    && Time.unscaledTime - _settingsDoc.LastBindTime > 0.1f)
                    _settingsDoc.Close();
                return;
            }
            CheckSettingsClosed();
            return;
        }

        bool pauseToggle = KeyBindings.Down(GameAction.Pause) || Input.GetKeyDown(KeyCode.Escape)
                        || Input.GetButtonDown("Start") || Input.GetKeyDown(KeyCode.JoystickButton7);

        // With the skill menu open, Escape only closes that menu
        if (pauseToggle && SkillTreeUI.OwnsEscape && !IsPaused) pauseToggle = false;

        if (pauseToggle)
        {
            if (IsPaused) Resume();
            else if (Time.timeScale > 0f) Pause();
            return;
        }

        if (IsPaused) HandlePauseControllerNav();
    }

    void HandlePauseControllerNav()
    {
        // B button
        if (Input.GetKeyDown(KeyCode.JoystickButton1))
        {
            if (optionsPanel != null && optionsPanel.style.display == DisplayStyle.Flex) { ShowMain(); return; }
            if (creditsPanel != null && creditsPanel.style.display == DisplayStyle.Flex) { ShowMain(); return; }
            Resume();
            return;
        }

        // A button
        if (Input.GetKeyDown(KeyCode.JoystickButton0))
        {
            if (_pauseElements != null && _pauseNavIdx < _pauseElements.Length)
            {
                var el = _pauseElements[_pauseNavIdx];
                if (el is Toggle t)
                    t.value = !t.value;
                else if (el is Button)
                {
                    using var evt = ClickEvent.GetPooled();
                    el.SendEvent(evt);
                }
            }
            return;
        }

        _pauseNavCooldown -= Time.unscaledDeltaTime;
        if (_pauseNavCooldown > 0f) return;

        float v  = Input.GetAxisRaw("Vertical");
        float dv = PauseSafeAxis("DpadY");
        if (Mathf.Abs(dv) > 0.3f) v = dv;
        if (Mathf.Abs(v) < 0.5f)
        {
            if (Input.GetKey(KeyCode.JoystickButton10)) v =  1f;
            if (Input.GetKey(KeyCode.JoystickButton11)) v = -1f;
        }

        float h  = Input.GetAxisRaw("Horizontal");
        float dh = PauseSafeAxis("DpadX");
        if (Mathf.Abs(dh) > 0.3f) h = dh;
        if (Mathf.Abs(h) < 0.5f)
        {
            if (Input.GetKey(KeyCode.JoystickButton13)) h =  1f;
            if (Input.GetKey(KeyCode.JoystickButton12)) h = -1f;
        }

        if (_pauseElements == null || _pauseElements.Length == 0) return;

        if (Mathf.Abs(v) > 0.5f)
        {
            int dir = v > 0 ? -1 : 1;
            _pauseNavIdx = ((_pauseNavIdx + dir) + _pauseElements.Length) % _pauseElements.Length;
            SetPauseFocus(_pauseNavIdx);
            _pauseNavCooldown = PauseNavDelay;
        }
        else if (Mathf.Abs(h) > 0.5f)
        {
            var el = _pauseElements[_pauseNavIdx];
            if (el is Slider s)
            {
                s.value = Mathf.Clamp(s.value + h * 0.05f * (s.highValue - s.lowValue), s.lowValue, s.highValue);
                _pauseNavCooldown = PauseNavDelay;
            }
            else if (el is Toggle t)
            {
                t.value = !t.value;
                _pauseNavCooldown = PauseNavDelay * 3f;
            }
        }
    }

    void SetPauseFocus(int idx)
    {
        _pauseFocused?.RemoveFromClassList("controller-focus");
        _pauseFocused = (_pauseElements != null && idx < _pauseElements.Length) ? _pauseElements[idx] : null;
        _pauseFocused?.AddToClassList("controller-focus");
        _pauseFocused?.Focus();
    }

    void CachePauseElements(VisualElement[] elements, int startIdx = 0)
    {
        _pauseFocused?.RemoveFromClassList("controller-focus");
        _pauseFocused = null;
        _pauseElements = elements;
        _pauseNavIdx   = startIdx;
        _pauseNavCooldown = 0f;
        SetPauseFocus(_pauseNavIdx);
    }

    static float PauseSafeAxis(string name) { try { return Input.GetAxisRaw(name); } catch { return 0f; } }

    void Pause()
    {
        IsPaused = true;
        Time.timeScale = 0f;
        // The UFO moves on unscaled time, so it needs its own pause flag
        if (UFOSpawner.Instance != null) UFOSpawner.Instance.Paused = true;
        overlay.style.display = DisplayStyle.Flex;
        ShowMain();
    }

    void ShowMain()
    {
        AudioListener.pause = true;
        optionsPanel.style.display = DisplayStyle.None;
        creditsPanel.style.display = DisplayStyle.None;
        mainPanel.style.display = DisplayStyle.Flex;
        CachePauseElements(new VisualElement[]
        {
            overlay.Q<Button>("pause-resume"),
            overlay.Q<Button>("pause-options-btn"),
            overlay.Q<Button>("pause-credits-btn"),
            overlay.Q<Button>("pause-restart"),
            overlay.Q<Button>("pause-quit"),
        });
    }

    void ShowCredits()
    {
        mainPanel.style.display = DisplayStyle.None;
        creditsPanel.style.display = DisplayStyle.Flex;
        CachePauseElements(new VisualElement[] { overlay.Q<Button>("pause-credits-back") });
    }

    void ShowOptions()
    {
        // Open the full settings screen (audio, video, gameplay, controller, controls)
        if (_settingsDoc != null)
        {
            overlay.style.display = DisplayStyle.None;
            _settingsWasOpen = true;
            _settingsDoc.Open();
            return;
        }

        var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
        if (settings != null)
        {
            masterSlider.SetValueWithoutNotify(settings.masterVolume);
            sfxSlider.SetValueWithoutNotify(settings.sfxVolume);
            musicSlider.SetValueWithoutNotify(settings.musicVolume);
            narratorSlider.SetValueWithoutNotify(settings.narratorVolume);
            SetLabel(masterLabel,  "Master",  settings.masterVolume);
            SetLabel(sfxLabel,     "SFX",     settings.sfxVolume);
            SetLabel(musicLabel,   "Music",   settings.musicVolume);
            SetLabel(narratorLabel,"Speech",  settings.narratorVolume);
            autoSkillToggle.SetValueWithoutNotify(settings.autoOpenSkillStore);
            commanderToggle.SetValueWithoutNotify(settings.commanderTips);
        }

        var pi = PlayerInput.Instance;
        if (pi != null)
        {
            ctrlCursorSlider.SetValueWithoutNotify(pi.cursorSpeed);
            ctrlDeadzoneSlider.SetValueWithoutNotify(pi.deadzone);
            ctrlAimCurveSlider.SetValueWithoutNotify(pi.aimCurve);
            ctrlAimAccelSlider.SetValueWithoutNotify(pi.aimAcceleration);
            ctrlAimDecelSlider.SetValueWithoutNotify(pi.aimDeceleration);
            ctrlInvertYToggle.SetValueWithoutNotify(pi.invertY);
            ctrlAimAssistToggle.SetValueWithoutNotify(pi.aimAssist);
            ctrlAimPullSlider  .SetValueWithoutNotify(pi.aimPull);
            ctrlAimEscapeSlider.SetValueWithoutNotify(pi.aimEscapeThreshold);
            ctrlScrollSlider   .SetValueWithoutNotify(pi.scrollSpeed);
            SetCtrlLabels(pi.cursorSpeed, pi.deadzone, pi.aimCurve, pi.aimAcceleration, pi.aimDeceleration, pi.scr
      ollSpeed, pi.aimPull, pi.aimEscapeThreshold);
        }

        mainPanel.style.display = DisplayStyle.None;
        optionsPanel.style.display = DisplayStyle.Flex;
        CachePauseElements(new VisualElement[]
        {
            masterSlider, sfxSlider, musicSlider, narratorSlider,
            autoSkillToggle, commanderToggle,
            aimCalXSlider, aimCalYSlider,
            ctrlCursorSlider, ctrlDeadzoneSlider, ctrlAimCurveSlider, ctrlAimAccelSlider, ctrlAimDecelSlider,
            ctrlScrollSlider, ctrlInvertYToggle, ctrlAimAssistToggle, ctrlAimPullSlider, ctrlAimEscapeSlider,
            overlay.Q<Button>("pause-options-back"),
        });
    }

    void OnVolumeChanged(int channel, float value)
    {
        var am = AudioManager.Instance;
        if (am == null) { Debug.LogWarning("PauseMenu: no AudioManager (start from the Menu scene)."); return; }

        if      (channel == 0) { am.SetVolume(value);         SetLabel(masterLabel,  "Master", value); }
        else if (channel == 1) { am.SetSfxVolume(value);     SetLabel(sfxLabel,     "SFX",    value); }
        else if (channel == 2) { am.SetMusicVolume(value);   SetLabel(musicLabel,   "Music",  value); }
        else                   { am.SetNarratorVolume(value); SetLabel(narratorLabel,"Speech", value); }
    }

    static void SetLabel(Label label, string name, float value)
    {
        if (label != null) label.text = name + ": " + Mathf.RoundToInt(value * 100f) + "%";
    }

    void OnControllerSettingChanged()
    {
        var pi = PlayerInput.Instance;
        if (pi == null) return;
        pi.cursorSpeed     = ctrlCursorSlider.value;
        pi.deadzone        = ctrlDeadzoneSlider.value;
        pi.aimCurve        = ctrlAimCurveSlider.value;
        pi.aimAcceleration = ctrlAimAccelSlider.value;
        pi.aimDeceleration = ctrlAimDecelSlider.value;
        pi.invertY         = ctrlInvertYToggle.value;
        pi.aimAssist            = ctrlAimAssistToggle.value;
        pi.aimPull              = ctrlAimPullSlider.value;
        pi.aimEscapeThreshold   = ctrlAimEscapeSlider.value;
        pi.scrollSpeed          = ctrlScrollSlider.value;
        SetCtrlLabels(pi.cursorSpeed, pi.deadzone, pi.aimCurve, pi.aimAcceleration, pi.aimDeceleration, pi.scrollS
      peed, pi.aimPull, pi.aimEscapeThreshold);

        var ss = pi.systemSettings;
        if (ss != null)
        {
            ss.controllerCursorSpeed  = pi.cursorSpeed;
            ss.controllerDeadzone     = pi.deadzone;
            ss.controllerAimCurve     = pi.aimCurve;
            ss.controllerAimAccel     = pi.aimAcceleration;
            ss.controllerAimDecel     = pi.aimDeceleration;
            ss.controllerInvertY      = pi.invertY;
            ss.controllerAimAssist    = pi.aimAssist;
            ss.controllerAimPull      = pi.aimPull;
            ss.controllerAimEscape    = pi.aimEscapeThreshold;
            ss.controllerScrollSpeed  = pi.scrollSpeed;
            ss.Save();
        }
    }

    void SetCtrlLabels(float cursor, float deadzone, float aimCurve, float aimAccel, float aimDecel, float scroll,
       float aimPull = 0.5f, float aimEscape = 0f)
    {
        float cursorPct  = (cursor    - ctrlCursorSlider.lowValue)   / (ctrlCursorSlider.highValue   - ctrlCursorS
      lider.lowValue);
        float dzonePct   = (deadzone  - ctrlDeadzoneSlider.lowValue)  / (ctrlDeadzoneSlider.highValue  - ctrlDeadz
      oneSlider.lowValue);
        float curvePct   = (aimCurve  - ctrlAimCurveSlider.lowValue)  / (ctrlAimCurveSlider.highValue  - ctrlAimCu
      rveSlider.lowValue);
        float accelPct   = (aimAccel  - ctrlAimAccelSlider.lowValue)  / (ctrlAimAccelSlider.highValue  - ctrlAimAc
      celSlider.lowValue);
        float decelPct   = (aimDecel  - ctrlAimDecelSlider.lowValue)  / (ctrlAimDecelSlider.highValue  - ctrlAimDe
      celSlider.lowValue);
        float scrollPct  = (scroll    - ctrlScrollSlider.lowValue)    / (ctrlScrollSlider.highValue    - ctrlScrol
      lSlider.lowValue);
        float pullPct    = (aimPull   - ctrlAimPullSlider.lowValue)   / (ctrlAimPullSlider.highValue   - ctrlAimPu
      llSlider.lowValue);
        float escapePct  = (aimEscape - ctrlAimEscapeSlider.lowValue) / (ctrlAimEscapeSlider.highValue - ctrlAimEs
      capeSlider.lowValue);
        if (ctrlCursorLabel    != null) ctrlCursorLabel.text    = "Cursor Speed: "        + Mathf.RoundToInt(curso
      rPct * 100f) + "%";
        if (ctrlDeadzoneLabel  != null) ctrlDeadzoneLabel.text  = "Deadzone: "            + Mathf.RoundToInt(dzone
      Pct  * 100f) + "%";
        if (ctrlAimCurveLabel  != null) ctrlAimCurveLabel.text  = "Aim Curve: "           + Mathf.RoundToInt(curve
      Pct  * 100f) + "%";
        if (ctrlAimAccelLabel  != null) ctrlAimAccelLabel.text  = "Aim Snap: " + Mathf.RoundToInt(accelPct  * 100f
      ) + "%";
        if (ctrlAimDecelLabel  != null) ctrlAimDecelLabel.text  = "Aim Stop: " + Mathf.RoundToInt(decelPct  * 100f
      ) + "%";
        if (ctrlScrollLabel    != null) ctrlScrollLabel.text    = "Scroll Speed: "        + Mathf.RoundToInt(scrol
      lPct * 100f) + "%";
        if (ctrlAimPullLabel   != null) ctrlAimPullLabel.text   = "Aim Pull: "            + Mathf.RoundToInt(pullP
      ct   * 100f) + "%";
        if (ctrlAimEscapeLabel != null) ctrlAimEscapeLabel.text = "Escape Sensitivity: "  + Mathf.RoundToInt(escap
      ePct * 100f) + "%";
    }

    void Resume()
    {
        if (!IsPaused) return;
        ClearPause();
        Time.timeScale = 1f;
    }

    void Restart()
    {
        if (!IsPaused) return;
        ClearPause();
#if MULTI_BUILD
        if (MultiGameManager.Instance != null)
            MultiGameManager.Instance.RestartMatch();
        else
#endif
            GameManager.Instance.RestartRun();
    }

    void QuitToMap()
    {
        if (!IsPaused) return;
        ClearPause();
#if MULTI_BUILD
        if (MultiGameManager.Instance != null)
            MultiGameManager.Instance.LeaveMatch();
        else
#endif
            GameManager.Instance.QuitToMap();
    }

    void ClearPause()
    {
        IsPaused = false;
        AudioListener.pause = false;
        if (UFOSpawner.Instance != null) UFOSpawner.Instance.Paused = false;
        if (overlay == null) return;
        overlay.focusController?.focusedElement?.Blur();
        _pauseFocused?.RemoveFromClassList("controller-focus");
        _pauseFocused = null;
        _pauseElements = null;
        overlay.style.display = DisplayStyle.None;
    }

    void OnDestroy()
    {
        Exists = false;
        if (!IsPaused) return;
        ClearPause();
        Time.timeScale = 1f;
    }
}`,
      },
      {
        id: "Scripts__AimReticle",
        path: "Scripts\\AimReticle.cs",
        name: "AimReticle.cs",
        description: `Dual-mode crosshair: in 3D mode it positions a world-space reticle where the weapon's ray would land; in 2D mode it draws a procedural screen-space crosshair that expands with movement/spray. In Hardcore Aim it also shows a small spray-prediction dot.`,
        code: `using UnityEngine;
using UnityEngine.UI;

public class AimReticle : MonoBehaviour
{
    [Header("3D World-Space Reticle")]
    public Camera cam;
    public Transform reticle;
    public GameObject aimReticle;
    public LayerMask hitMask;
    public WeaponManager weaponManager;

    [Header("2D Screen-Space Reticle")]
    [Tooltip("The existing AimCanvas in the scene (Screen Space - Camera).")]
    public Canvas aimCanvas;
    [Tooltip("Optional sprite for the 2D crosshair. Leave empty to use the built-in procedural crosshair.")]
    public Sprite screenspaceSprite;

    private RectTransform canvasRect;
    private RectTransform screenReticleRect;
    private RectTransform sprayDotRect;
    private bool useScreenspace = false;

    private void Start()
    {
        if (cam == null)
            cam = Camera.main;

        if (weaponManager == null)
            weaponManager = Object.FindFirstObjectByType<WeaponManager>();

        // --- 3D reticle setup (unchanged) ---
        GameObject clone = Instantiate(aimReticle, transform.position, Quaternion.identity * Quaternion.Euler(90, 
      0, 0));
        clone.transform.localScale = new Vector3(0.5f, 0.5f, 0.5f);
        clone.GetComponent<Renderer>().sortingOrder = 9999;
        reticle = clone.transform;

        foreach (Renderer r in clone.GetComponentsInChildren<Renderer>(true))
        {
            r.material.SetInt("_ZTest", (int)UnityEngine.Rendering.CompareFunction.Always);
            r.material.SetInt("_ZWrite", 0);
            r.material.renderQueue = (int)UnityEngine.Rendering.RenderQueue.Overlay;
        }

        // --- 2D reticle setup ---
        SetupScreenspaceReticle();

        // Apply the saved setting
        bool savedMode = PlayerInput.Settings != null && PlayerInput.Settings.screenspaceReticle;
        SetScreenspaceMode(savedMode);
    }

    private void SetupScreenspaceReticle()
    {
        if (aimCanvas == null)
        {
            Debug.LogError("AimReticle: AimCanvas is not assigned. Assign it in the Inspector.");
            return;
        }

        canvasRect = aimCanvas.GetComponent<RectTransform>();

        // Container that we move each frame to the aim position
        GameObject reticleGO = new GameObject("ScreenReticle");
        reticleGO.transform.SetParent(aimCanvas.transform, false);
        screenReticleRect = reticleGO.AddComponent<RectTransform>();
        screenReticleRect.sizeDelta = Vector2.zero;
        screenReticleRect.anchorMin = new Vector2(0.5f, 0.5f);
        screenReticleRect.anchorMax = new Vector2(0.5f, 0.5f);

        if (screenspaceSprite != null)
        {
            Image img = reticleGO.AddComponent<Image>();
            img.sprite = screenspaceSprite;
            img.color = Color.white;
            img.raycastTarget = false;
            screenReticleRect.sizeDelta = new Vector2(256, 256);
        }
        else
        {
            BuildProceduralCrosshair(reticleGO);
        }

        reticleGO.SetActive(false); // hidden until mode is applied

        // Spray-prediction dot (shown in hardcore mode only)
        GameObject dotGO = new GameObject("SprayDot");
        dotGO.transform.SetParent(aimCanvas.transform, false);
        sprayDotRect = dotGO.AddComponent<RectTransform>();
        sprayDotRect.anchorMin = new Vector2(0.5f, 0.5f);
        sprayDotRect.anchorMax = new Vector2(0.5f, 0.5f);
        sprayDotRect.sizeDelta = new Vector2(6, 6);
        Image dotImg = dotGO.AddComponent<Image>();
        dotImg.color = Color.red;
        dotImg.raycastTarget = false;
        dotGO.SetActive(false);
    }

    // Four-bar crosshair with a centre dot, built entirely from UI Images
    private void BuildProceduralCrosshair(GameObject parent)
    {
        Color color = Color.white;
        float len   = 10f;
        float thick = 2f;
        float gap   = 5f;   // distance from centre to the start of each bar

        CreateBar(parent, "Top",    new Vector2(0,  gap + len * 0.5f),  new Vector2(thick, len), color);
        CreateBar(parent, "Bottom", new Vector2(0, -(gap + len * 0.5f)), new Vector2(thick, len), color);
        CreateBar(parent, "Left",   new Vector2(-(gap + len * 0.5f), 0), new Vector2(len, thick), color);
        CreateBar(parent, "Right",  new Vector2( gap + len * 0.5f,  0), new Vector2(len, thick), color);
        CreateBar(parent, "Dot",    Vector2.zero,                        new Vector2(thick, thick), color);
    }

    private void CreateBar(GameObject parent, string name, Vector2 pos, Vector2 size, Color color)
    {
        GameObject go = new GameObject(name);
        go.transform.SetParent(parent.transform, false);
        RectTransform rt = go.AddComponent<RectTransform>();
        rt.anchorMin = new Vector2(0.5f, 0.5f);
        rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.anchoredPosition = pos;
        rt.sizeDelta = size;
        Image img = go.AddComponent<Image>();
        img.color = color;
        img.raycastTarget = false;
    }

    // Called from SettingsMenu and on Start to switch modes
    public void SetScreenspaceMode(bool screenspace)
    {
        useScreenspace = screenspace;
        if (screenReticleRect != null)
            screenReticleRect.gameObject.SetActive(screenspace && enabled);
        if (sprayDotRect != null)
            sprayDotRect.gameObject.SetActive(false); // Update() controls this each frame
        // Hide the 3D reticle either way: Update() re-shows it next frame when 3D mode is on,
        // and it must stay hidden when the 2D one is chosen
        if (reticle != null)
            reticle.gameObject.SetActive(false);
    }

    private void OnEnable()
    {
        if (useScreenspace && screenReticleRect != null)
            screenReticleRect.gameObject.SetActive(true);
    }

    private void OnDisable()
    {
        // UIManager disables this component on game-over; hide both reticle types
        if (screenReticleRect != null)
            screenReticleRect.gameObject.SetActive(false);
        if (sprayDotRect != null)
            sprayDotRect.gameObject.SetActive(false);
        if (reticle != null)
            reticle.gameObject.SetActive(false);
    }

    private void OnDestroy()
    {
        if (screenReticleRect != null)
            Destroy(screenReticleRect.gameObject);
        if (sprayDotRect != null)
            Destroy(sprayDotRect.gameObject);
    }

    void Update()
    {
        // Follow the saved crosshair style even if the settings were loaded after this started
        // (co-op zones have no GameManager to load them first)
        var saved = PlayerInput.Settings;
        if (saved != null && saved.screenspaceReticle != useScreenspace)
            SetScreenspaceMode(saved.screenspaceReticle);

        // Hide the aim reticle entirely while a controller is driving input ?
        // PlayerInput.virtualCrosshair takes over as the crosshair in that mode.
        bool usingController = PlayerInput.Instance != null && PlayerInput.Instance.IsUsingController;
        if (usingController)
        {
            if (reticle != null) reticle.gameObject.SetActive(false);
            if (screenReticleRect != null) screenReticleRect.gameObject.SetActive(false);
            if (sprayDotRect != null) sprayDotRect.gameObject.SetActive(false);
            return;
        }

        if (useScreenspace)
        {
            // Keep the 3D reticle off while the 2D one is in use
            if (reticle != null && reticle.gameObject.activeSelf)
                reticle.gameObject.SetActive(false);

            // Bring the crosshair back after a controller hid it
            if (screenReticleRect != null && !screenReticleRect.gameObject.activeSelf)
                screenReticleRect.gameObject.SetActive(true);
            UpdateScreenspaceReticle();
        }
        else
            UpdateWorldspaceReticle();
    }

    private void UpdateWorldspaceReticle()
    {
        Vector3 aimPos = PlayerInput.Instance != null ? PlayerInput.Instance.AimPosition : Input.mousePosition;

        RaycastWeapon weapon = weaponManager != null ? weaponManager.currentWeapon : null;

        bool hardcore = PlayerInput.Settings != null && PlayerInput.Settings.hardcoreAim;

        if (cam == null) cam = Camera.main;
        if (cam == null) return;

        Ray camRay = cam.ScreenPointToRay(aimPos);

        Vector3 origin = cam.transform.position;

        Vector3 targetPoint = Physics.Raycast(camRay, out RaycastHit camHit, 500f, hitMask)
            ? camHit.point
            : camRay.origin + camRay.direction * 500f;

        Vector3 dir = (hardcore && weapon != null)
            ? weapon.GetSprayDirection((targetPoint - origin).normalized)
            : camRay.direction;

        if (Physics.Raycast(origin, dir, out RaycastHit hit, 500f, hitMask))
        {
            reticle.position = hit.point + cam.transform.forward * -0.01f;
            reticle.rotation = Quaternion.LookRotation(cam.transform.forward, Vector3.up);
            reticle.gameObject.SetActive(true);
        }
        else
        {
            reticle.gameObject.SetActive(false);
        }
    }

    private void UpdateScreenspaceReticle()
    {
        if (screenReticleRect == null || canvasRect == null) return;

        Vector2 aimPos = PlayerInput.Instance != null
            ? (Vector2)PlayerInput.Instance.AimPosition
            : (Vector2)Input.mousePosition;

        // Move the crosshair to the cursor position
        RectTransformUtility.ScreenPointToLocalPointInRectangle(
            canvasRect, aimPos, aimCanvas.worldCamera, out Vector2 localPoint);
        screenReticleRect.anchoredPosition = localPoint;

        // Spray dot ? only in hardcore mode
        bool hardcore = PlayerInput.Settings != null && PlayerInput.Settings.hardcoreAim;

        if (!hardcore || sprayDotRect == null)
        {
            if (sprayDotRect != null) sprayDotRect.gameObject.SetActive(false);
            return;
        }

        if (cam == null) cam = Camera.main;
        if (cam == null) return;

        // Reuse the same spray-corrected raycast as the 3D reticle
        RaycastWeapon weapon = weaponManager != null ? weaponManager.currentWeapon : null;

        Vector3 origin = weapon != null && weapon.tracerSpawnPoint != null
            ? weapon.tracerSpawnPoint.position
            : cam.transform.position;

        Ray camRay = cam.ScreenPointToRay(aimPos);
        Vector3 targetPoint = Physics.Raycast(camRay, out RaycastHit camHit, 500f, hitMask)
            ? camHit.point
            : camRay.origin + camRay.direction * 500f;

        Vector3 dir = (targetPoint - origin).normalized;
        if (weapon != null)
            dir = weapon.GetSprayDirection(dir);

        if (Physics.Raycast(origin, dir, out RaycastHit hit, 500f, hitMask))
        {
            // Project the 3D hit point back to screen space, then to canvas space
            Vector3 screenPos = cam.WorldToScreenPoint(hit.point);
            RectTransformUtility.ScreenPointToLocalPointInRectangle(
                canvasRect, screenPos, aimCanvas.worldCamera, out Vector2 dotLocal);
            sprayDotRect.anchoredPosition = dotLocal;
            sprayDotRect.gameObject.SetActive(true);
        }
        else
        {
            sprayDotRect.gameObject.SetActive(false);
        }
    }
}`,
      },
      {
        id: "Scripts__WavePopup",
        path: "Scripts\\WavePopup.cs",
        name: "WavePopup.cs",
        description: `Brief animated banner that appears at the start of each wave ("Wave 3", "Final Wave", etc.) with a scale-in/out tween and auto-dismisses. Fed by WaveManager.`,
        code: `using UnityEngine;
using TMPro;

public class WavePopup : MonoBehaviour
{
    public TMP_Text popupText;
    public float fadeInTime  = 0.3f;
    public float holdTime    = 1.5f;
    public float fadeOutTime = 0.4f;

    CanvasGroup group;
    public bool IsVisible => group != null && group.alpha > 0f;

    void Awake()
    {
        group = GetComponent<CanvasGroup>();
        if (group != null) group.alpha = 0f;
    }

    public void ShowWave(int waveNumber) => ShowMessage("Wave " + waveNumber);

    public void ShowMessage(string message)
    {
        if (HUDManager.Instance != null)
        {
            HUDManager.Instance.ShowMessage(message);
            return;
        }

        // Legacy UGUI fallback
        if (popupText != null) popupText.text = message;
        if (group == null) return;
        StopAllCoroutines();
        StartCoroutine(FadeRoutine());
    }

    System.Collections.IEnumerator FadeRoutine()
    {
        float t = 0f;
        while (t < fadeInTime) { t += Time.deltaTime; group.alpha = Mathf.Lerp(0f, 1f, t / fadeInTime); yield retu
      rn null; }
        yield return new WaitForSeconds(holdTime);
        t = 0f;
        while (t < fadeOutTime) { t += Time.deltaTime; group.alpha = Mathf.Lerp(1f, 0f, t / fadeOutTime); yield re
      turn null; }
    }
}`,
      },
      {
        id: "Scripts__AmmoDisplay",
        path: "Scripts\\AmmoDisplay.cs",
        name: "AmmoDisplay.cs",
        description: `HUD component that updates a TextMeshPro label with current/max ammo and reloading state. Subscribes to events from WeaponManager so it only redraws on actual changes.`,
        code: `using UnityEngine;
using TMPro;

public class AmmoDisplay : MonoBehaviour
{
    public WeaponManager weaponManager;

    [Header("Grenades")]
    public GrenadeThrow grenadeThrow;

    [Header("Legacy UGUI (unused when HUDManager present)")]
    public TextMeshProUGUI ammoText;
    public TextMeshProUGUI grenadeText;

    private float _nextLookup;

    // In multiplayer the player is created at runtime, so the scene can't be wired to it
    // in advance. Find this machine's own player through its camera.
    void FindLocalPlayer()
    {
        if (Time.unscaledTime < _nextLookup) return;
        _nextLookup = Time.unscaledTime + 0.5f;

        Camera cam = Camera.main;
        if (cam == null) return;
        if (weaponManager == null) weaponManager = cam.GetComponentInParent<WeaponManager>();
        if (grenadeThrow == null)  grenadeThrow  = cam.GetComponentInParent<GrenadeThrow>();
    }

    void Update()
    {
        if (weaponManager == null || grenadeThrow == null) FindLocalPlayer();

        if (weaponManager != null && weaponManager.currentWeapon != null)
        {
            int currentAmmo = weaponManager.currentWeapon.CurrentAmmo;
            int magazineSize = weaponManager.currentWeapon.EffectiveMagazineSize;

            if (HUDManager.Instance != null)
                HUDManager.Instance.UpdateAmmo(currentAmmo, magazineSize);
            else if (ammoText != null)
                ammoText.text = currentAmmo + " / " + magazineSize;
        }

        if (grenadeThrow != null)
        {
            int effectiveMax = grenadeThrow.maxGrenades + (SkillTreeManager.Instance != null && SkillTreeManager.I
      nstance.extraGrenadeUnlocked
                ? SkillTreeManager.Instance.extraGrenadeAmount : 0);

            if (HUDManager.Instance != null)
                HUDManager.Instance.UpdateGrenades(grenadeThrow.GrenadesLeft, effectiveMax);
            else if (grenadeText != null)
                grenadeText.text = grenadeThrow.GrenadesLeft >= effectiveMax ? "Grenades: Max" : "Grenades: " + gr
      enadeThrow.GrenadesLeft;
        }
    }
}`,
      },
      {
        id: "Scripts__HitCounterUI",
        path: "Scripts\\HitCounterUI.cs",
        name: "HitCounterUI.cs",
        description: `Small HUD panel showing consecutive-hit streak count and optional streak bonus popup. Resets on a miss or on wave end.`,
        code: `using TMPro;
using UnityEngine;

public class HitCounterUI : MonoBehaviour
{
    public static HitCounterUI Instance;

    public TMP_Text counterText;
    public TMP_Text accuracyText;

    void Awake()
    {
        if (Instance != null && Instance != this)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this;
        
    }
    void Update()
    {
        if (GameManager.Instance == null || counterText == null || accuracyText == null) return;
        counterText.text = GameManager.Instance.zombiesKilled + " / " +
                           GameManager.Instance.totalTargets;
        accuracyText.text =
            "Hits: " + GameManager.Instance.targetsHit +
            " / Shots: " + GameManager.Instance.shotsFired +
            " (" + GameManager.Instance.Accuracy.ToString("F1") + "%)";
    }
}`,
      },
      {
        id: "Scripts__BreathUI",
        path: "Scripts\\BreathUI.cs",
        name: "BreathUI.cs",
        description: `HUD element for the Hardcore Aim breath-control mechanic: shows a lung-capacity bar that depletes while the player holds breath and recovers over time. Syncs with PlayerSkill's BreathBonus stat.`,
        code: `using UnityEngine;
using UnityEngine.UI;
using TMPro;

public class BreathUI : MonoBehaviour
{
    [Header("References")]
    public WeaponManager weaponManager;
    public Slider breathSlider;
    public TextMeshProUGUI breathLabel;
    public CanvasGroup canvasGroup;

    [Header("Colors")]
    public Color normalColor     = new Color(0.4f, 0.8f, 1f);
    public Color exhaustedColor  = new Color(1f,  0.2f, 0.2f);

    [Header("Fade")]
    [Tooltip("Hide the bar when breath is full and not exhausted")]
    public bool hideWhenFull = true;
    public float fadeSpeed = 4f;

    private Image fillImage;
    private float targetAlpha = 0f;

    void Start()
    {
        if (weaponManager == null)
            weaponManager = Object.FindFirstObjectByType<WeaponManager>();

        if (breathSlider != null && breathSlider.fillRect != null)
            fillImage = breathSlider.fillRect.GetComponent<Image>();

        if (breathSlider != null)
        {
            breathSlider.minValue = 0f;
            breathSlider.maxValue = 1f;
        }
    }

    void Update()
    {
        bool hardcore = PlayerInput.Settings != null && PlayerInput.Settings.hardcoreAim;

        if (!hardcore)
        {
            if (canvasGroup != null) canvasGroup.alpha = 0f;
            return;
        }

        RaycastWeapon weapon = weaponManager != null ? weaponManager.currentWeapon : null;
        if (weapon == null) return;

        float stamina    = weapon.BreathStamina;
        bool exhausted   = weapon.IsExhausted;

        if (breathSlider != null)
            breathSlider.value = stamina;

        Color col = exhausted ? exhaustedColor : normalColor;
        if (fillImage  != null) fillImage.color   = col;
        if (breathLabel != null)
        {
            breathLabel.text  = exhausted ? "Exhausted" : "Breath";
            breathLabel.color = col;
        }

        targetAlpha = (hideWhenFull && stamina >= 1f && !exhausted) ? 0f : 1f;

        if (canvasGroup != null)
            canvasGroup.alpha = Mathf.MoveTowards(canvasGroup.alpha, targetAlpha, fadeSpeed * Time.deltaTime);
    }
}`,
      },
      {
        id: "Scripts__ComboPopup",
        path: "Scripts\\ComboPopup.cs",
        name: "ComboPopup.cs",
        description: `Briefly displays a floating combo-multiplier label (×2, ×3, etc.) above the HUD when the player chains kills quickly. Animates in with a scale punch and fades out via a coroutine.`,
        code: `using UnityEngine;
using TMPro;

public class ComboPopup : MonoBehaviour
{
    public float floatSpeed = 3f;
    public float fadeTime = 1.2f;

    private TextMeshPro tmp;
    private float timer;
    private Camera cam;

    void Awake()
    {
        tmp = GetComponent<TextMeshPro>();
        cam = Camera.main;
    }

    public void Init(string text, int comboCount)
    {
        tmp.text = text;
        tmp.fontSize = 3f + comboCount * 0.2f;
        tmp.color = comboCount switch
        {
            2 => Color.yellow,
            3 => new Color(1f, 0.5f, 0f),
            4 => Color.red,
            _ => Color.magenta
        };
        Destroy(gameObject, fadeTime);
    }

    void Update()
    {
        transform.position += Vector3.up * floatSpeed * Time.deltaTime;
        if (cam == null) cam = Camera.main;
        if (cam != null) transform.forward = cam.transform.forward;
        timer += Time.deltaTime;
        tmp.alpha = Mathf.Lerp(1f, 0f, timer / fadeTime);
    }
}`,
      },
      {
        id: "Scripts__DamageNumber",
        path: "Scripts\\DamageNumber.cs",
        name: "DamageNumber.cs",
        description: `Spawnable floating damage number that rises, fades, and destroys itself. Colour-codes headshots (gold) vs body shots (white) and scales size with damage amount.`,
        code: `using UnityEngine;
using TMPro;

public class DamageNumber : MonoBehaviour
{
    public float floatSpeed = 2f;
    public float fadeTime = 1f;

    private TextMeshPro tmp;
    private float timer;
    private Camera cam;

    void Awake()
    {
        tmp = GetComponent<TextMeshPro>();
        cam = Camera.main;
    }

    public void Init(int damage, bool isHeadshot)
    {
        if (isHeadshot)
        {
            tmp.text = damage.ToString() + "!";
            tmp.color = Color.red;
            tmp.fontSize = 5f;
        }
        else
        {
            tmp.text = damage.ToString();
            tmp.color = Color.yellow;
            tmp.fontSize = 3.5f;
        }

        Destroy(gameObject, fadeTime);
    }

    void Update()
    {
        // Float upward
        transform.position += Vector3.up * floatSpeed * Time.deltaTime;

        // Always face camera
        if (cam == null) cam = Camera.main;
        if (cam != null) transform.forward = cam.transform.forward;

        // Fade out
        timer += Time.deltaTime;
        float alpha = Mathf.Lerp(1f, 0f, timer / fadeTime);
        tmp.alpha = alpha;
    }
}`,
      },
      {
        id: "Scripts__DamageNumberSpawner",
        path: "Scripts\\DamageNumberSpawner.cs",
        name: "DamageNumberSpawner.cs",
        description: `Singleton that instantiates DamageNumber prefabs at world positions on demand, called by ZombieHealth whenever the zombie takes damage.`,
        code: `using UnityEngine;

public class DamageNumberSpawner : MonoBehaviour
{
    public static DamageNumberSpawner Instance;

    public GameObject damageNumberPrefab;

    void Awake()
    {
        Instance = this;
    }

    public void Spawn(int damage, Vector3 worldPosition, bool isHeadshot = false)
    {
        // Slight random offset so numbers don't stack
        Vector3 offset = new Vector3(Random.Range(-0.3f, 0.3f), 1.5f, Random.Range(-0.3f, 0.3f));
        GameObject obj = Instantiate(damageNumberPrefab, worldPosition + offset, Quaternion.identity);
        obj.GetComponent<DamageNumber>().Init(damage, isHeadshot);
    }
}`,
      },
      {
        id: "Scripts__HeadshotMarker",
        path: "Scripts\\HeadshotMarker.cs",
        name: "HeadshotMarker.cs",
        description: `Minimal stub that marks a hitbox collider as a headshot zone so RaycastWeapon can apply the headshot damage multiplier when the raycast hits it.`,
        code: `using UnityEngine;

public class HeadshotMarker : MonoBehaviour { }`,
      },
      {
        id: "Scripts__LeaderboardUI",
        path: "Scripts\\LeaderboardUI.cs",
        name: "LeaderboardUI.cs",
        description: `UI Toolkit leaderboard screen showing a paginated list of Steam leaderboard entries (rank, name, score). Built entirely in code with no UXML; supports solo and co-op board switching.`,
        code: `using Steamworks;
using UnityEngine;
using UnityEngine.UIElements;

public class LeaderboardUI : MonoBehaviour
{
    public static LeaderboardUI Instance;

    [SerializeField] private UIDocument uiDocument;

    private VisualElement overlay;
    private VisualElement rowsContainer;
    private Label statusLabel;
    private Label pageLabel;
    private Button prevBtn;
    private Button nextBtn;
    private Button[] tabBtns = new Button[3];

    private Button[] modeBtns = new Button[2];

    private int currentTab = 0;
    private int currentMode = 0; // 0 = solo boards, 1 = co-op boards
    private int currentPage = 1;

    // Which Steam board the current mode + zone tab points at
    private int BoardIndex => currentTab + currentMode * SteamLeaderboards.SoloBoards;
    private const int PageSize = 10;

    private CallResult<LeaderboardScoresDownloaded_t> m_downloadResult;

    static readonly string[] TabLabels = { "ZONE ALPHA", "ZONE BRAVO", "ZONE CHARLIE" };

    void Awake()
    {
        Instance = this;
    }

    void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }

    // UI Toolkit keeps the same elements across disable/enable, so click handlers are added once
    private VisualElement _wiredRoot;

    void OnEnable()
    {
        if (uiDocument == null) uiDocument = GetComponent<UIDocument>();
        var root = uiDocument.rootVisualElement;
        if (root == _wiredRoot) { if (overlay != null) overlay.style.display = DisplayStyle.None; return; }
        _wiredRoot = root;

        root.panel.visualTree.RegisterCallback<UnityEngine.UIElements.KeyDownEvent>(e =>
        {
            if (e.keyCode == KeyCode.Tab) { e.StopPropagation(); }
        }, UnityEngine.UIElements.TrickleDown.TrickleDown);

        overlay       = root.Q<VisualElement>("lb-overlay");
        rowsContainer = root.Q<VisualElement>("lb-rows");
        statusLabel   = root.Q<Label>("lb-status");
        pageLabel     = root.Q<Label>("lb-page");
        prevBtn       = root.Q<Button>("lb-prev");
        nextBtn       = root.Q<Button>("lb-next");

        for (int i = 0; i < 3; i++)
        {
            int idx = i;
            tabBtns[i] = root.Q<Button>("lb-tab-" + i);
            if (tabBtns[i] != null)
                tabBtns[i].clicked += () => SelectTab(idx);
        }

        for (int i = 0; i < 2; i++)
        {
            int mode = i;
            modeBtns[i] = root.Q<Button>("lb-mode-" + i);
            if (modeBtns[i] != null)
                modeBtns[i].clicked += () => SelectMode(mode);
        }

        var closeBtn = root.Q<Button>("lb-close");
        if (closeBtn != null) { closeBtn.clicked -= Hide; closeBtn.clicked += Hide; }

        if (prevBtn != null) prevBtn.clicked += () => { currentPage--; FetchScores(); };
        if (nextBtn != null) nextBtn.clicked += () => { currentPage++; FetchScores(); };

        if (overlay != null) overlay.style.display = DisplayStyle.None;

        if (!SteamManager.Initialized) return;
        if (m_downloadResult == null)
            m_downloadResult = CallResult<LeaderboardScoresDownloaded_t>.Create(OnScoresDownloaded);
    }

    public void OpenLeaderboard()
    {
        // Block in-game ? only allowed from the main menu scene.
        string scene = UnityEngine.SceneManagement.SceneManager.GetActiveScene().name;
        if (scene == "Map" || scene == "MapMulti" || scene == "MapMulti2") return;

        if (overlay == null) return;
        overlay.style.display = DisplayStyle.Flex;
        currentPage = 1;
        RefreshTabStyles();
        FetchScores();
    }

    public void Hide()
    {
        if (overlay == null) return;
        overlay.style.display = DisplayStyle.None;
    }

    void SelectTab(int idx)
    {
        currentTab = idx;
        currentPage = 1;
        RefreshTabStyles();
        FetchScores();
    }

    void SelectMode(int mode)
    {
        currentMode = mode;
        currentPage = 1;
        RefreshTabStyles();
        FetchScores();
    }

    void RefreshTabStyles()
    {
        for (int i = 0; i < 2; i++)
            if (modeBtns[i] != null)
                modeBtns[i].EnableInClassList("lb-tab--active", i == currentMode);

        for (int i = 0; i < 3; i++)
        {
            if (tabBtns[i] == null) continue;
            tabBtns[i].EnableInClassList("lb-tab--active", i == currentTab);
        }
    }

    void FetchScores()
    {
        SetStatus("Loading...");

        if (!SteamManager.Initialized) { SetStatus("Steam not running."); return; }

        var lb = SteamLeaderboards.Instance;
        if (lb == null || !lb.IsBoardReady(BoardIndex))
        {
            SetStatus("Leaderboard not ready.");
            return;
        }

        int rangeStart = (currentPage - 1) * PageSize + 1;
        int rangeEnd   = rangeStart + PageSize - 1;

        int totalEntries = SteamUserStats.GetLeaderboardEntryCount(lb.GetBoard(BoardIndex));
        if (prevBtn != null) prevBtn.SetEnabled(currentPage > 1);
        if (nextBtn != null) nextBtn.SetEnabled(rangeEnd < totalEntries);
        if (pageLabel != null) pageLabel.text = "Page " + currentPage;

        if (m_downloadResult == null)
            m_downloadResult = CallResult<LeaderboardScoresDownloaded_t>.Create(OnScoresDownloaded);

        var handle = SteamUserStats.DownloadLeaderboardEntries(
            lb.GetBoard(BoardIndex),
            ELeaderboardDataRequest.k_ELeaderboardDataRequestGlobal,
            rangeStart, rangeEnd
        );
        m_downloadResult.Set(handle);
    }

    private void OnScoresDownloaded(LeaderboardScoresDownloaded_t cb, bool ioFail)
    {
        if (ioFail) { SetStatus("Failed to load scores."); return; }

        if (cb.m_cEntryCount == 0)
        {
            SetStatus(currentPage == 1 ? "No scores yet." : "No more entries.");
            return;
        }

        rowsContainer.Clear();
        HideStatus();

        string localName = SteamFriends.GetPersonaName();
        bool namesPending = false;

        for (int i = 0; i < cb.m_cEntryCount; i++)
        {
            int[] details = new int[2];
            SteamUserStats.GetDownloadedLeaderboardEntry(cb.m_hSteamLeaderboardEntries, i, out LeaderboardEntry_t 
      entry, details, details.Length);

            string playerName = SteamFriends.GetFriendPersonaName(entry.m_steamIDUser);

            // Co-op rows carry the other player's Steam id with the score: show both names
            string rowName = playerName;
            if (currentMode == 1 && entry.m_cDetails >= 2)
            {
                ulong partnerRaw = (uint)details[0] | ((ulong)(uint)details[1] << 32);
                var partnerId = new CSteamID(partnerRaw);
                if (partnerId.IsValid())
                {
                    // Steam may not know a stranger's name yet; ask for it and reload once it has had time
                    if (SteamFriends.RequestUserInformation(partnerId, true)) namesPending = true;
                    string partnerName = SteamFriends.GetFriendPersonaName(partnerId);
                    if (!string.IsNullOrEmpty(partnerName)) rowName = playerName + "  &  " + partnerName;
                }
            }

            var row = new VisualElement();
            row.AddToClassList("lb-row");
            if (playerName == localName) row.AddToClassList("lb-row--highlight");

            var rank = new Label(entry.m_nGlobalRank.ToString());
            rank.AddToClassList("lb-row-rank");
            if (entry.m_nGlobalRank <= 3) rank.AddToClassList("lb-row-rank--top3");

            var name  = new Label(rowName);
            name.AddToClassList("lb-row-name");

            var score = new Label(entry.m_nScore.ToString("N0"));
            score.AddToClassList("lb-row-score");

            // Clicking a row opens that player's Steam profile in the overlay
            CSteamID profileId = entry.m_steamIDUser;
            row.tooltip = "Open Steam profile";
            row.RegisterCallback<ClickEvent>(_ =>
            {
                if (SteamManager.Initialized)
                    SteamFriends.ActivateGameOverlayToUser("steamid", profileId);
            });
            row.RegisterCallback<MouseEnterEvent>(_ => row.style.backgroundColor = new Color(1f, 1f, 1f, 0.12f));
            row.RegisterCallback<MouseLeaveEvent>(_ => row.style.backgroundColor = StyleKeyword.Null);

            row.Add(rank); row.Add(name); row.Add(score);
            rowsContainer.Add(row);
        }

        // Some partner names were still being fetched: load the page once more shortly
        if (namesPending && !reloadedForNames)
        {
            reloadedForNames = true;
            Invoke(nameof(FetchScores), 1.5f);
        }
        else reloadedForNames = false;
    }

    private bool reloadedForNames;

    public bool IsOpen => overlay != null && overlay.style.display == DisplayStyle.Flex;

    void Update()
    {
        if (!IsOpen) return;

        // B button = close
        if (Input.GetKeyDown(KeyCode.JoystickButton1))
        {
            Hide();
            return;
        }

        // Y switches between the solo and co-op boards
        if (Input.GetKeyDown(KeyCode.JoystickButton3))
            SelectMode(1 - currentMode);

        // LB / RB cycle tabs
        if (Input.GetKeyDown(KeyCode.JoystickButton4))
            SelectTab((currentTab + 2) % 3);
        if (Input.GetKeyDown(KeyCode.JoystickButton5))
            SelectTab((currentTab + 1) % 3);

        // Rising-edge right trigger for next page
        float rt = PlayerInput.Instance != null ? PlayerInput.Instance.RightTrigger : Mathf.Max(0f, Input.GetAxisR
      aw("RightTrigger"));
        bool rtPressed = rt > 0.5f && !_rtWasDown;
        _rtWasDown = rt > 0.5f;

        bool ltPressed = PlayerInput.Instance != null && PlayerInput.Instance.LeftTriggerPressed;

        if (ltPressed && currentPage > 1) { currentPage--; FetchScores(); }
        if (rtPressed)                    { currentPage++; FetchScores(); }
    }

    private bool _rtWasDown;

    void SetStatus(string msg)
    {
        rowsContainer.Clear();
        if (statusLabel == null) return;
        statusLabel.text = msg;
        statusLabel.style.display = DisplayStyle.Flex;
    }

    void HideStatus()
    {
        if (statusLabel == null) return;
        statusLabel.style.display = DisplayStyle.None;
    }
}`,
      },
      {
        id: "Scripts__LeaderboardHandler",
        path: "Scripts\\LeaderboardHandler.cs",
        name: "LeaderboardHandler.cs",
        description: `Receives score data from SteamLeaderboards and feeds it into LeaderboardUI. Handles the transition between the pending-fetch state and the populated list.`,
        code: `using Steamworks;
using UnityEngine;

public class LeaderboardHandler : MonoBehaviour
{
    private SteamLeaderboard_t currentLeaderboard;
    private CallResult<LeaderboardFindResult_t> m_findResult = new CallResult<LeaderboardFindResult_t>();

    public void InitLeaderboard(string name)
    {
        SteamAPICall_t handle = SteamUserStats.FindLeaderboard(name);
        m_findResult.Set(handle, OnLeaderboardFound);
    }

    private void OnLeaderboardFound(LeaderboardFindResult_t pCallback, bool bIOFailure)
    {
        if (pCallback.m_bLeaderboardFound != 0 && !bIOFailure)
        {
            currentLeaderboard = pCallback.m_hSteamLeaderboard;
            Debug.Log("Leaderboard found!");
        }
    }
    public void UploadScore(int score)
    {
        // k_ELeaderboardUploadScoreMethodKeepBest ensures we only update if the new score is higher
        SteamAPICall_t handle = SteamUserStats.UploadLeaderboardScore(currentLeaderboard,
            ELeaderboardUploadScoreMethod.k_ELeaderboardUploadScoreMethodKeepBest, score, null, 0);
    }
}`,
      },
      {
        id: "Scripts__LeaderboardFader",
        path: "Scripts\\LeaderboardFader.cs",
        name: "LeaderboardFader.cs",
        description: `Coroutine-driven fade in/out controller for the leaderboard overlay panel, ensuring a smooth entrance/exit animation when scores are displayed after a run.`,
        code: `using System.Collections;
using UnityEngine;

[RequireComponent(typeof(CanvasGroup))]
public class LeaderboardFader : MonoBehaviour
{
    public float holdTime = 2f;
    public float fadeTime = 1f;

    private CanvasGroup canvasGroup;
    private Coroutine fadeCoroutine;

    void Awake()
    {
        canvasGroup = GetComponent<CanvasGroup>();
    }

    void OnEnable()
    {
        if (fadeCoroutine != null) StopCoroutine(fadeCoroutine);
        fadeCoroutine = StartCoroutine(HoldThenFade());
    }

    public void ResetFade()
    {
        if (fadeCoroutine != null) StopCoroutine(fadeCoroutine);
        canvasGroup.alpha = 1f;
        fadeCoroutine = StartCoroutine(HoldThenFade());
    }

    IEnumerator HoldThenFade()
    {
        canvasGroup.alpha = 1f;
        yield return new WaitForSecondsRealtime(holdTime);

        float elapsed = 0f;
        while (elapsed < fadeTime)
        {
            canvasGroup.alpha = 1f - (elapsed / fadeTime);
            elapsed += Time.unscaledDeltaTime;
            yield return null;
        }
        canvasGroup.alpha = 0f;
    }
}`,
      },
      {
        id: "Scripts__LeaderboardOpener",
        path: "Scripts\\LeaderboardOpener.cs",
        name: "LeaderboardOpener.cs",
        description: `Single-method component that opens the Steam overlay leaderboard for a specific board ID via SteamFriends.ActivateGameOverlayToWebPage, invoked from a UI button.`,
        code: `using UnityEngine;

public class LeaderboardOpener : MonoBehaviour
{
    public void Open() => LeaderboardUI.Instance?.OpenLeaderboard();
}`,
      },
      {
        id: "Scripts__DDOLleaderboard",
        path: "Scripts\\DDOLleaderboard.cs",
        name: "DDOLleaderboard.cs",
        description: `DontDestroyOnLoad wrapper for the leaderboard UI object so the high-score overlay persists across scene loads without being destroyed.`,
        code: `using UnityEngine;

public class DDOLleaderboard : MonoBehaviour
{
    // Start is called once before the first execution of Update after the MonoBehaviour is created
    void Start()
    {
        
    }

    // Update is called once per frame
    void Update()
    {
        
    }
}`,
      },
      {
        id: "Scripts__KeepUISelected",
        path: "Scripts\\KeepUISelected.cs",
        name: "KeepUISelected.cs",
        description: `Utility that re-selects a specified UI element every frame if nothing is selected — prevents the controller navigation focus from being lost after a button press or scene event.`,
        code: `using UnityEngine;
using UnityEngine.EventSystems;

public class KeepUISelected : MonoBehaviour
{
    public GameObject defaultButton;
    private GameObject lastSelected;

    void Update()
    {
        bool usingController = PlayerInput.Instance != null
            ? PlayerInput.Instance.IsUsingController
            : Input.GetJoystickNames().Length > 0;

        var current = EventSystem.current.currentSelectedGameObject;

        if (current != null)
        {
            lastSelected = current;
            // Clear highlight when mouse takes over
            if (!usingController)
                EventSystem.current.SetSelectedGameObject(null);
        }
        else if (usingController)
        {
            // Restore focus when switching back to controller
            if (lastSelected != null)
                EventSystem.current.SetSelectedGameObject(lastSelected);
            else if (defaultButton != null)
                EventSystem.current.SetSelectedGameObject(defaultButton);
        }
    }
}`,
      },
      {
        id: "Scripts__HueShift",
        path: "Scripts\\HueShift.cs",
        name: "HueShift.cs",
        description: `Applies a time-varying hue-shift to a renderer material (using a shader _Hue property), used on power-up crates and certain VFX to cycle their colour over time.`,
        code: `using UnityEngine;
using UnityEngine.UI;

public class HueShift : MonoBehaviour
{
    [Header("Settings")]
    public Image panelImage;
    public float cycleSpeed = 0.1f;

    [Header("Color Properties")]
    [Range(0, 1)] public float saturation = 1f;
    [Range(0, 1)] public float value = 1f;
    [Range(0, 1)] public float alpha = 0.4f; // New Alpha Slider

    private float _currentHue = 0f;

    void Start()
    {
        if (panelImage == null)
            panelImage = GetComponent<Image>();
    }

    void Update()
    {
        if (panelImage == null) return;

        // 1. Move the hue forward
        _currentHue += Time.deltaTime * cycleSpeed;
        if (_currentHue > 1f) _currentHue -= 1f;

        // 2. Generate the core color (This defaults to alpha 1.0)
        Color newColor = Color.HSVToRGB(_currentHue, saturation, value);

        // 3. Manually set the alpha to your desired value
        newColor.a = alpha;

        // 4. Apply it to the panel
        panelImage.color = newColor;
    }
}`,
      },
    ],
  },
  {
    name: "Audio",
    scripts: [
      {
        id: "Scripts__AudioManager",
        path: "Scripts\\AudioManager.cs",
        name: "AudioManager.cs",
        description: `Singleton that exposes SetVolume, SetSfxVolume, SetMusicVolume, and SetNarratorVolume — each converts a 0–1 slider value to decibels with Mathf.Log10 and applies it to the corresponding AudioMixer group.`,
        code: `using UnityEngine;
using UnityEngine.Audio;
public class AudioManager : MonoBehaviour
{
    public static AudioManager Instance { get; private set; }

    [SerializeField] private SystemSettings settings;
    [SerializeField] private AudioMixer audioMixer; // drag MainMixer here
    [SerializeField] public AudioMixerGroup masterGroup;    // drag Master group here (fallback)
    [SerializeField] public AudioMixerGroup narratorGroup;  // drag Narrator group here

    void Awake()
    {
        // If one already exists, destroy this duplicate
        if (Instance != null)
        {
            Destroy(gameObject);
            return;
        }

        Instance = this;
        DontDestroyOnLoad(gameObject);

        if (audioMixer != null)
        {
            if (masterGroup   == null) { var g = audioMixer.FindMatchingGroups("Master");          foreach (var x 
      in g) { if (x.name == "Master")   { masterGroup   = x; break; } } }
            if (narratorGroup == null) { var g = audioMixer.FindMatchingGroups("Master/Narrator"); foreach (var x 
      in g) { if (x.name == "Narrator") { narratorGroup = x; break; } } }
        }
    }

    void Start()
    {    
        settings.Load();
        audioMixer.SetFloat("Master", ToDecibels(settings.masterVolume));
        audioMixer.SetFloat("SFX",    ToDecibels(settings.sfxVolume));
        audioMixer.SetFloat("Music",  ToDecibels(settings.musicVolume));
        // apply on boot
    }

    public void SetVolume(float value)
    {
        settings.masterVolume = value;                // update the SO
        ApplyVolume(value);                           // apply immediately
        settings.Save();                              // persist it
    }


    public void SetSfxVolume(float value)
    {
        settings.sfxVolume = value;
        // If using an AudioMixer:
        audioMixer.SetFloat("SFX", ToDecibels(value));
        settings.Save();
    }

    public void SetMusicVolume(float value)
    {
        settings.musicVolume = value;
        audioMixer.SetFloat("Music", ToDecibels(value));
        settings.Save();
    }

    public float NarratorVolume => settings != null ? settings.narratorVolume : 1f;

    public void SetNarratorVolume(float value)
    {
        settings.narratorVolume = value;
        Narrator.Instance?.ApplyVolume(value);
        settings.Save();
    }

    private void ApplyVolume(float value)
    {
        audioMixer.SetFloat("Master", ToDecibels(value));
    }

    // Sliders are 0-1 but mixers use decibels ? this converts correctly
    private float ToDecibels(float value)
    {
        return value > 0.001f ? Mathf.Log10(value) * 20f : -80f;
    }
}

`,
      },
      {
        id: "Scripts__GunshotSound",
        path: "Scripts\\GunshotSound.cs",
        name: "GunshotSound.cs",
        description: `AudioSource wrapper on the weapon that plays a randomised gunshot clip with slight pitch variation each time the weapon fires. Routed through the SFX AudioMixer group.`,
        code: `using UnityEngine;
using UnityEngine.Audio;

public class GunshotSound : MonoBehaviour
{
    [SerializeField] private AudioMixerGroup sfxGroup; // drag MainMixer/SFX here

    public AudioClip gunshotClip;
    private AudioSource audioSource;

    void Awake()
    {
        audioSource = GetComponent<AudioSource>();
        audioSource.outputAudioMixerGroup = sfxGroup;
    }

    public void PlayGunshot()
    {
        audioSource.PlayOneShot(gunshotClip, 1f);
    }
}`,
      },
      {
        id: "Scripts__HeadshotSound",
        path: "Scripts\\HeadshotSound.cs",
        name: "HeadshotSound.cs",
        description: `AudioSource wrapper that plays a distinct headshot audio cue (a bone-crack or ping) when the headshot hitbox is hit, supplementing the regular gunshot audio.`,
        code: `using UnityEngine;
using UnityEngine.Audio;

public class HeadshotSound : MonoBehaviour
{
    [SerializeField] 
    private AudioMixerGroup sfxGroup; // drag MainMixer/SFX here

    public AudioClip headshotClip;   // assign your sound file in Inspector
    [Range(0f, 1f)] public float volume = 0.5f;

    AudioSource src;
    

    void Awake()
    {
        src = gameObject.AddComponent<AudioSource>();
        src.outputAudioMixerGroup = sfxGroup;
        src.spatialBlend = 0f;
        src.playOnAwake = false;
        


      }

    public void PlayHeadshot()
    {
        if (headshotClip == null) return;

        src.spatialBlend = 1f;
        src.clip = headshotClip;
        src.pitch = Random.Range(0.8f, 1.2f);
        src.volume = volume;
        src.Play();
    }

}`,
      },
      {
        id: "Scripts__BrassImpactSound",
        path: "Scripts\\BrassImpactSound.cs",
        name: "BrassImpactSound.cs",
        description: `AudioSource wrapper that plays a randomised brass-casing-bounce sound when a shell hits a surface, using an array of clips and slight pitch variation for realism.`,
        code: `using UnityEngine;
using UnityEngine.Audio;

public class BrassImpactSound : MonoBehaviour
{
    [SerializeField] private AudioMixerGroup sfxGroup; // drag MainMixer/SFX here

    public AudioClip brassClip;
    public float volume = 0.75f;
    public float minVelocity = 0.2f;

    private AudioSource audioSource;
    private Rigidbody rb;
    private bool hasPlayed = false;

    void Start()
    {
        rb = GetComponent<Rigidbody>();

        audioSource = gameObject.AddComponent<AudioSource>();
        audioSource.outputAudioMixerGroup = sfxGroup;
        audioSource.spatialBlend = 1f;
        audioSource.playOnAwake = false;
        audioSource.maxDistance = 10f;
        audioSource.minDistance = 1f;
        audioSource.volume = volume;
        audioSource.clip = brassClip;
    }

    void OnCollisionEnter(Collision collision)
    {
        if (hasPlayed) return;

        if (rb.linearVelocity.magnitude > minVelocity)
        {
            audioSource.Play();
            hasPlayed = true;
        }
    }
}`,
      },
      {
        id: "Scripts__BrassShell",
        path: "Scripts\\BrassShell.cs",
        name: "BrassShell.cs",
        description: `Spawns and physics-simulates an ejected brass shell casing from the weapon's ejection port. Applies a small random impulse so shells scatter naturally before the AutoDestroyParticle cleans them up.`,
        code: `using UnityEngine;

public class BrassShell : MonoBehaviour
{
    public float lifetime = 4f;

    void Start()
    {
        Destroy(gameObject, lifetime);
    }
    

}`,
      },
      {
        id: "Scripts__ProceduralShotSound",
        path: "Scripts\\ProceduralShotSound.cs",
        name: "ProceduralShotSound.cs",
        description: `Builds a gunshot audio clip at runtime from parameters (crack frequency, reverb, decay) rather than loading a fixed .wav file, allowing variety without a large asset bundle.`,
        code: `using UnityEngine;

[RequireComponent(typeof(AudioSource))]
public class ProceduralShotSound : MonoBehaviour
{
    public float volume = 0.5f;
    public float pitchRandomness = 0.15f;

    private AudioSource audioSource;
    private AudioClip shotClip;

    private AudioReverbFilter reverb;

    void Awake()
    {
        audioSource = GetComponent<AudioSource>();
        audioSource.spatialBlend = 0f;
        audioSource.playOnAwake = false;

        // Add reverb filter
        reverb = gameObject.AddComponent<AudioReverbFilter>();
        reverb.reverbPreset = AudioReverbPreset.Hallway; // or Cave, Arena, Generic, etc.
        reverb.decayTime = 0.6f; // shorter decay for gunshots

        shotClip = GenerateShotClip();
    }


    AudioClip GenerateShotClip()
    {
        int sampleRate = 44100;
        float duration = 0.08f; // short gunshot burst
        int sampleCount = (int)(sampleRate * duration);

        float[] samples = new float[sampleCount];

        for (int i = 0; i < sampleCount; i++)
        {
            float t = (float)i / sampleRate;

            // Sharp attack, fast decay
            float envelope = Mathf.Exp(-t * 40f);

            // Noise burst + low tone
            float noise = (Random.value * 2f - 1f) * 0.6f;
            float tone = Mathf.Sin(2f * Mathf.PI * 180f * t) * 0.4f;

            samples[i] = (noise + tone) * envelope;
        }

        AudioClip clip = AudioClip.Create("ProceduralShot", sampleCount, 1, sampleRate, false);
        clip.SetData(samples, 0);
        return clip;
    }

    public void PlayShot()
    {
        audioSource.pitch = 1f + Random.Range(-pitchRandomness, pitchRandomness);
        audioSource.PlayOneShot(shotClip, volume);
    }
}`,
      },
    ],
  },
  {
    name: "Steam Integration",
    scripts: [
      {
        id: "Scripts__SteamManager",
        path: "Scripts\\SteamManager.cs",
        name: "SteamManager.cs",
        description: `Standard Steamworks.NET SteamManager singleton boilerplate. Calls SteamAPI.Init on start, runs SteamAPI.RunCallbacks every frame, and cleans up with SteamAPI.Shutdown on application quit.`,
        code: `// The SteamManager is designed to work with Steamworks.NET
// This file is released into the public domain.
// Where that dedication is not recognized you are granted a perpetual,
// irrevocable license to copy and modify this file as you see fit.
//
// Version: 1.0.12

#if !(UNITY_STANDALONE_WIN || UNITY_STANDALONE_LINUX || UNITY_STANDALONE_OSX || STEAMWORKS_WIN || STEAMWORKS_LIN_O
      SX)
#define DISABLESTEAMWORKS
#endif

using UnityEngine;
#if !DISABLESTEAMWORKS
using System.Collections;
using Steamworks;
#endif

//
// The SteamManager provides a base implementation of Steamworks.NET on which you can build upon.
// It handles the basics of starting up and shutting down the SteamAPI for use.
//
[DisallowMultipleComponent]
public class SteamManager : MonoBehaviour
{
#if !DISABLESTEAMWORKS
    protected static bool s_EverInitialized = false;

    protected static SteamManager s_instance;
    protected static SteamManager Instance {
        get {
            if (s_instance == null) {
                return new GameObject("SteamManager").AddComponent<SteamManager>();
            }
            else {
                return s_instance;
            }
        }
    }

    protected bool m_bInitialized = false;
    public static bool Initialized {
        get {
            // Once Steam has shut down (e.g. while quitting), don't build a new SteamManager:
            // its Awake would try to start the SteamAPI a second time and throw
            if (s_instance == null && s_EverInitialized) return false;
            return Instance.m_bInitialized;
        }
    }

    protected SteamAPIWarningMessageHook_t m_SteamAPIWarningMessageHook;

    [AOT.MonoPInvokeCallback(typeof(SteamAPIWarningMessageHook_t))]
    protected static void SteamAPIDebugTextHook(int nSeverity, System.Text.StringBuilder pchDebugText) {
        Debug.LogWarning(pchDebugText);
    }

#if UNITY_2019_3_OR_NEWER
    // In case of disabled Domain Reload, reset static members before entering Play Mode.
    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.SubsystemRegistration)]
    private static void InitOnPlayMode()
    {
        s_EverInitialized = false;
        s_instance = null;
    }
#endif

    protected virtual void Awake() {
        // Only one instance of SteamManager at a time!
        if (s_instance != null) {
            Destroy(gameObject);
            return;
        }
        s_instance = this;

        if(s_EverInitialized) {
            // This is almost always an error.
            // The most common case where this happens is when SteamManager gets destroyed because of Application.
      Quit(),
            // and then some Steamworks code in some other OnDestroy gets called afterwards, creating a new SteamM
      anager.
            // You should never call Steamworks functions in OnDestroy, always prefer OnDisable if possible.
            throw new System.Exception("Tried to Initialize the SteamAPI twice in one session!");
        }

        // We want our SteamManager Instance to persist across scenes.
        DontDestroyOnLoad(gameObject);

        if (!Packsize.Test()) {
            Debug.LogError("[Steamworks.NET] Packsize Test returned false, the wrong version of Steamworks.NET is 
      being run in this platform.", this);
        }

        if (!DllCheck.Test()) {
            Debug.LogError("[Steamworks.NET] DllCheck Test returned false, One or more of the Steamworks binaries 
      seems to be the wrong version.", this);
        }

        try {
            // If Steam is not running or the game wasn't started through Steam, SteamAPI_RestartAppIfNecessary st
      arts the
            // Steam client and also launches this game again if the User owns it. This can act as a rudimentary f
      orm of DRM.

            // Once you get a Steam AppID assigned by Valve, you need to replace AppId_t.Invalid with it and
            // remove steam_appid.txt from the game depot. eg: "(AppId_t)480" or "new AppId_t(480)".
            // See the Valve documentation for more information: https://partner.steamgames.com/doc/sdk/api#initia
      lization_and_shutdown
            if (SteamAPI.RestartAppIfNecessary(new AppId_t(4703450))) {
                Application.Quit();
                return;
            }
        }
        catch (System.DllNotFoundException e) { // We catch this exception here, as it will be the first occurrenc
      e of it.
            Debug.LogError("[Steamworks.NET] Could not load [lib]steam_api.dll/so/dylib. It's likely not in the co
      rrect location. Refer to the README for more details.\\n" + e, this);

            Application.Quit();
            return;
        }

        // Initializes the Steamworks API.
        // If this returns false then this indicates one of the following conditions:
        // [*] The Steam client isn't running. A running Steam client is required to provide implementations of th
      e various Steamworks interfaces.
        // [*] The Steam client couldn't determine the App ID of game. If you're running your application from the
       executable or debugger directly then you must have a [code-inline]steam_appid.txt[/code-inline] in your game dire
      ctory next to the executable, with your app ID in it and nothing else. Steam will look for this file in the curren
      t working directory. If you are running your executable from a different directory you may need to relocate the [c
      ode-inline]steam_appid.txt[/code-inline] file.
        // [*] Your application is not running under the same OS user context as the Steam client, such as a diffe
      rent user or administration access level.
        // [*] Ensure that you own a license for the App ID on the currently active Steam account. Your game must 
      show up in your Steam library.
        // [*] Your App ID is not completely set up, i.e. in Release State: Unavailable, or it's missing default p
      ackages.
        // Valve's documentation for this is located here:
        // https://partner.steamgames.com/doc/sdk/api#initialization_and_shutdown
        m_bInitialized = SteamAPI.Init();
        if (!m_bInitialized) {
            Debug.LogError("[Steamworks.NET] SteamAPI_Init() failed. Refer to Valve's documentation or the comment
       above this line for more information.", this);

            return;
        }

        s_EverInitialized = true;
    }

    // This should only ever get called on first load and after an Assembly reload, You should never Disable the S
      teamworks Manager yourself.
    protected virtual void OnEnable() {
        if (s_instance == null) {
            s_instance = this;
        }

        if (!m_bInitialized) {
            return;
        }

        if (m_SteamAPIWarningMessageHook == null) {
            // Set up our callback to receive warning messages from Steam.
            // You must launch with "-debug_steamapi" in the launch args to receive warnings.
            m_SteamAPIWarningMessageHook = new SteamAPIWarningMessageHook_t(SteamAPIDebugTextHook);
            SteamClient.SetWarningMessageHook(m_SteamAPIWarningMessageHook);
        }
    }

    // OnApplicationQuit gets called too early to shutdown the SteamAPI.
    // Because the SteamManager should be persistent and never disabled or destroyed we can shutdown the SteamAPI 
      here.
    // Thus it is not recommended to perform any Steamworks work in other OnDestroy functions as the order of exec
      ution can not be garenteed upon Shutdown. Prefer OnDisable().
    protected virtual void OnDestroy() {
        if (s_instance != this) {
            return;
        }

        s_instance = null;

        if (!m_bInitialized) {
            return;
        }

        SteamAPI.Shutdown();
    }

    protected virtual void Update() {
        if (!m_bInitialized) {
            return;
        }

        // Run Steam client callbacks
        SteamAPI.RunCallbacks();
    }
#else
    public static bool Initialized
    {
        get
        {
            return false;
        }
    }
#endif // !DISABLESTEAMWORKS
}`,
      },
      {
        id: "Scripts__SteamScript",
        path: "Scripts\\SteamScript.cs",
        name: "SteamScript.cs",
        description: `Hooks the Steam overlay activation callback (Callback<GameOverlayActivated_t>). When the overlay opens it pauses the game (skipped in co-op to avoid desyncing the other player). Also registers SteamUserStats callbacks for stat storage.`,
        code: `using UnityEngine;
using Steamworks;

public class SteamScript : MonoBehaviour
{
    protected Callback<GameOverlayActivated_t> m_GameOverlayActivated;
    protected Callback<UserStatsReceived_t> m_UserStatsReceived;

    public static bool StatsReady = false;
    private static float timeScaleBeforeOverlay = 1f;

    void Start()
    {
        if (SteamManager.Initialized)
        {
            string name = SteamFriends.GetPersonaName();
            Debug.Log(name);
            SteamUserStats.RequestUserStats(SteamUser.GetSteamID());
            // Stats may already be available from SteamManager init
            StatsReady = true;
        }
    }

    private void OnEnable()
    {
        if (SteamManager.Initialized)
        {
            m_GameOverlayActivated = Callback<GameOverlayActivated_t>.Create(OnGameOverlayActivated);
            m_UserStatsReceived = Callback<UserStatsReceived_t>.Create(OnUserStatsReceived);
        }
    }

    private void OnUserStatsReceived(UserStatsReceived_t pCallback)
    {
        StatsReady = true;
        Debug.Log("Steam stats received, achievements ready.");
    }

    private void OnGameOverlayActivated(GameOverlayActivated_t pCallback)
    {
#if MULTI_BUILD
        // In co-op the host runs the game for both players, so the overlay must not pause it
        if (Mirror.NetworkServer.active || Mirror.NetworkClient.active) return;
#endif
        if (pCallback.m_bActive != 0)
        {
            Debug.Log("Steam Overlay has been activated");
            timeScaleBeforeOverlay = Time.timeScale;
            Time.timeScale = 0;
        }
        else
        {
            Debug.Log("Steam Overlay has been closed");
            Time.timeScale = timeScaleBeforeOverlay;
        }
    }

    public void ZombiesKilledPlusPlus()
    {
        if (!SteamManager.Initialized) return;
        SteamUserStats.GetStat("totalZombiesKilled", out int statStorage);
        SteamUserStats.SetStat("totalZombiesKilled",statStorage + 1);
        
    }
}`,
      },
      {
        id: "Scripts__SteamLeaderBoards",
        path: "Scripts\\SteamLeaderBoards.cs",
        name: "SteamLeaderBoards.cs",
        description: `Manages 6 Steam leaderboards (3 solo boards for the three zones + 3 matching co-op boards). FindOrCreateLeaderboard creates co-op boards on first run. UploadScore(int score, int levelIndex) queues the submission if the board handle isn't ready yet.`,
        code: `using Steamworks;
using UnityEngine;

public class SteamLeaderboards : MonoBehaviour
{
    public static SteamLeaderboards Instance;

    // 0-2: solo boards, one per zone.  3-5: the co-op boards for the same zones
    // (the same names MultiLeaderboard uploads co-op scores to).
    public static readonly string[] BoardNames =
    {
        "Zone_Alpha_Score", "Zone_Bravo_Score", "Zone_Charlie_Score",
        "CoopScore_Alpha",  "CoopScore_Bravo",  "CoopScore_Charlie",
    };
    public const int SoloBoards = 3;

    private SteamLeaderboard_t[] boards = new SteamLeaderboard_t[BoardNames.Length];
    private bool[] boardReady = new bool[BoardNames.Length];

    private CallResult<LeaderboardFindResult_t>[]  m_findResults  = new CallResult<LeaderboardFindResult_t>[BoardN
      ames.Length];
    private CallResult<LeaderboardScoreUploaded_t> m_uploadResult = new CallResult<LeaderboardScoreUploaded_t>();

    private int pendingScore = -1;
    private int pendingLevel = -1;

    void Awake()
    {
        if (Instance == null) Instance = this;
        else { Destroy(gameObject); return; }
    }

    void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }

    void Start()
    {
        if (!SteamManager.Initialized) { Debug.LogWarning("SteamLeaderboards: Steam not initialized."); return; }
        for (int i = 0; i < BoardNames.Length; i++)
        {
            int idx = i;
            m_findResults[i] = CallResult<LeaderboardFindResult_t>.Create((cb, ioFail) => OnLeaderboardFound(cb, i
      oFail, idx));
            // Co-op boards are created on first use, the same way co-op uploads do it
            var handle = i < SoloBoards
                ? SteamUserStats.FindLeaderboard(BoardNames[i])
                : SteamUserStats.FindOrCreateLeaderboard(BoardNames[i],
                    ELeaderboardSortMethod.k_ELeaderboardSortMethodDescending,
                    ELeaderboardDisplayType.k_ELeaderboardDisplayTypeNumeric);
            m_findResults[i].Set(handle);
        }
    }

    private void OnLeaderboardFound(LeaderboardFindResult_t cb, bool ioFail, int idx)
    {
        if (!ioFail && cb.m_bLeaderboardFound != 0)
        {
            boards[idx] = cb.m_hSteamLeaderboard;
            boardReady[idx] = true;
            Debug.Log($"SteamLeaderboards: board '{BoardNames[idx]}' ready.");

            if (pendingLevel == idx && pendingScore >= 0)
            {
                UploadScore(pendingScore, pendingLevel);
                pendingScore = -1;
                pendingLevel = -1;
            }
        }
        else
        {
            Debug.LogError($"SteamLeaderboards: board '{BoardNames[idx]}' not found. ioFail={ioFail}");
        }
    }

    public bool IsBoardReady(int levelIndex) =>
        levelIndex >= 0 && levelIndex < boardReady.Length && boardReady[levelIndex];

    public SteamLeaderboard_t GetBoard(int levelIndex) => boards[levelIndex];

    public void UploadScore(int score, int levelIndex)
    {
        if (!SteamManager.Initialized) { Debug.LogWarning("SteamLeaderboards: Steam not initialized."); return; }
        if (!IsBoardReady(levelIndex))
        {
            Debug.LogWarning($"SteamLeaderboards: board {levelIndex} not ready ? queuing score {score}.");
            pendingScore = score;
            pendingLevel = levelIndex;
            return;
        }

        var handle = SteamUserStats.UploadLeaderboardScore(
            boards[levelIndex],
            ELeaderboardUploadScoreMethod.k_ELeaderboardUploadScoreMethodKeepBest,
            score, null, 0
        );
        m_uploadResult.Set(handle, OnScoreUploaded);
        Debug.Log($"SteamLeaderboards: uploading score {score} to '{BoardNames[levelIndex]}'...");
    }

    private void OnScoreUploaded(LeaderboardScoreUploaded_t cb, bool ioFail)
    {
        if (ioFail || cb.m_bSuccess == 0)
        {
            Debug.LogError($"SteamLeaderboards: upload FAILED. ioFail={ioFail}");
            return;
        }
        bool newBest = cb.m_bScoreChanged != 0;
        Debug.Log($"SteamLeaderboards: upload OK. score={cb.m_nScore} newBest={newBest} rank={cb.m_nGlobalRankNew}
      ");
    }
}`,
      },
    ],
  },
  {
    name: "Multiplayer",
    scripts: [
      {
        id: "Scripts__ShooterNetworkManager",
        path: "Scripts\\ShooterNetworkManager.cs",
        name: "ShooterNetworkManager.cs",
        description: `Custom NetworkManager using FizzySteamworks as transport. OnLobbyCreated creates a Steam lobby and sets up host, OnLobbyEntered handles joining. Rejects a third connection attempt. StartMatch(sceneName) records isTwoPlayer and loads the game scene.`,
        code: `#if MULTI_BUILD
using Mirror;
using Steamworks;
using UnityEngine;

/// <summary>
/// Custom NetworkManager for the co-op lobby.
/// Uses FizzySteamworks transport ? players connect via Steam ID, no IP needed.
/// Add this + FizzySteamworks component to a "NetworkManager" GameObject in MapMulti.
/// </summary>
public class ShooterNetworkManager : NetworkManager
{
    public static new ShooterNetworkManager singleton =>
        NetworkManager.singleton as ShooterNetworkManager;

    // Scene to load when host clicks START
    [HideInInspector] public string pendingScene = "";

    // Steam lobby callbacks
    private Callback<LobbyCreated_t> _lobbyCreated;
    private Callback<LobbyEnter_t>   _lobbyEntered;
    // GameLobbyJoinRequested_t is handled by SteamLobbyBridge (persistent across scenes)

    private CSteamID _currentLobby;

    /// <summary>The Steam lobby this machine is in (host or joined), or an invalid id if none.</summary>
    public CSteamID CurrentLobby => _currentLobby;

    // ?? Lifecycle ??????????????????????????????????????????????????????????????

    public override void Awake()
    {
        // If a NetworkManager already exists (DontDestroyOnLoad from previous scene), destroy this one
        if (singleton != null && singleton != this)
        {
            Destroy(gameObject);
            return;
        }
        base.Awake();
    }

    public override void Start()
    {
        base.Start();

        if (!SteamManager.Initialized) return;

        _lobbyCreated = Callback<LobbyCreated_t>.Create(OnLobbyCreated);
        _lobbyEntered = Callback<LobbyEnter_t>.Create(OnLobbyEntered);
    }

    // ?? Host flow ??????????????????????????????????????????????????????????????

    public void HostLobby()
    {
        if (!SteamManager.Initialized)
        {
            Debug.LogWarning("[ShooterNetworkManager] Steam not initialized ? falling back to KCP.");
            StartHost();
            return;
        }
        // Create a friends-only Steam lobby (max 2)
        _hostCancelled = false;
        SteamMatchmaking.CreateLobby(ELobbyType.k_ELobbyTypeFriendsOnly, 2);
    }

    private bool _hostCancelled;

    // Cancels hosting whether or not Steam has finished creating the lobby yet
    public void CancelHost()
    {
        _hostCancelled = true;
        if (NetworkServer.active) StopHost();
    }

    private void OnLobbyCreated(LobbyCreated_t cb)
    {
        if (_hostCancelled)
        {
            if (cb.m_eResult == EResult.k_EResultOK)
                SteamMatchmaking.LeaveLobby(new CSteamID(cb.m_ulSteamIDLobby));
            return;
        }
        if (cb.m_eResult != EResult.k_EResultOK)
        {
            Debug.LogError("[ShooterNetworkManager] Lobby creation failed: " + cb.m_eResult);
            MapMultiController.Instance?.OnLobbyError("Failed to create lobby.");
            return;
        }

        _currentLobby = new CSteamID(cb.m_ulSteamIDLobby);

        // Store host Steam ID in lobby data so joining client can find it
        SteamMatchmaking.SetLobbyData(_currentLobby, "HostSteamID",
            SteamUser.GetSteamID().ToString());

        // Set the network address to our Steam ID and start hosting
        networkAddress = SteamUser.GetSteamID().ToString();
        StartHost();

        MapMultiController.Instance?.OnLobbyCreated(_currentLobby.m_SteamID);
        Debug.Log("[ShooterNetworkManager] Lobby created: " + _currentLobby);
    }

    // ?? Join flow ?????????????????????????????????????????????????????????????
    // SteamLobbyBridge calls SteamMatchmaking.JoinLobby() ? we just handle the result.

    private void OnLobbyEntered(LobbyEnter_t cb)
    {
        if (NetworkServer.active) return; // we are the host, ignore

        _currentLobby = new CSteamID(cb.m_ulSteamIDLobby);

        // Get the host's Steam ID from lobby data and connect
        string hostId = SteamMatchmaking.GetLobbyData(_currentLobby, "HostSteamID");
        if (string.IsNullOrEmpty(hostId))
        {
            Debug.LogError("[ShooterNetworkManager] Could not read HostSteamID from lobby.");
            return;
        }

        networkAddress = hostId;
        StartClient();

        MapMultiController.Instance?.OnClientJoined();
        Debug.Log("[ShooterNetworkManager] Joined lobby, connecting to host: " + hostId);
    }

    // ?? Server callbacks ???????????????????????????????????????????????????????

    public override void OnServerConnect(NetworkConnectionToClient conn)
    {
        base.OnServerConnect(conn);

        // Host's own local connection is not P2
        bool isRemoteClient = conn != NetworkServer.localConnection;
        if (!isRemoteClient) return;

        // Reject 3rd+ connections
        if (NetworkServer.connections.Count > 2)
        {
            Debug.Log("[ShooterNetworkManager] Lobby full ? rejecting.");
            _rejected.Add(conn.connectionId); // its disconnect is not player 2 leaving
            conn.Disconnect();
            return;
        }

        Debug.Log("[ShooterNetworkManager] P2 connected.");
        MapMultiController.Instance?.OnPlayerConnected(2);
    }

    private readonly System.Collections.Generic.HashSet<int> _rejected = new();

    public override void OnServerDisconnect(NetworkConnectionToClient conn)
    {
        base.OnServerDisconnect(conn);
        bool wasRemoteClient = conn != NetworkServer.localConnection;
        if (!wasRemoteClient) return;
        if (_rejected.Remove(conn.connectionId)) return;
        Debug.Log("[ShooterNetworkManager] P2 disconnected.");
        MapMultiController.Instance?.OnPlayerDisconnected(1);
    }

    public override void OnClientConnect()
    {
        base.OnClientConnect();
        MapMultiController.Instance?.OnClientJoined();
    }

    // Called on client when a scene finishes loading
    public override void OnClientSceneChanged()
    {
        base.OnClientSceneChanged();
        // Without a player prefab Mirror never marks the client ready ? do it manually
        if (!NetworkClient.ready)
            NetworkClient.Ready();

        // The player (and its camera) is created here, when a zone finishes loading, so it
        // works whether or not "Auto Create Player" is ticked and never spawns in the lobby.
        bool inLobby = UnityEngine.SceneManagement.SceneManager.GetActiveScene().name == LobbySceneName;
        if (!inLobby && playerPrefab != null && NetworkClient.ready && NetworkClient.localPlayer == null)
            NetworkClient.AddPlayer();
    }

    const string LobbySceneName = "MapMulti";

    // Set just before the game stops the network itself, so the disconnect isn't treated as losing the host
    public static bool LeavingOnPurpose;

    public override void OnClientDisconnect()
    {
        base.OnClientDisconnect();
        MapMultiController.Instance?.OnClientLeft();

        // A joined player who loses the host mid-game goes back to the lobby instead of freezing.
        // When the game itself is leaving, it loads the lobby on its own.
        bool onPurpose = LeavingOnPurpose;
        LeavingOnPurpose = false;
        if (!onPurpose && !NetworkServer.active)
        {
            string scene = UnityEngine.SceneManagement.SceneManager.GetActiveScene().name;
            if (scene != LobbySceneName)
            {
                Time.timeScale = 1f;
                UnityEngine.SceneManagement.SceneManager.LoadScene(LobbySceneName);
            }
        }
    }

    // ?? Start match ???????????????????????????????????????????????????????????

    public void StartMatch(string sceneName)
    {
        if (!NetworkServer.active) return;
        GameManager.isTwoPlayer = NetworkServer.connections.Count >= 2;
        ServerChangeScene(sceneName);
    }

    // ?? Cleanup ???????????????????????????????????????????????????????????????

    public override void OnStopHost()
    {
        base.OnStopHost();
        if (SteamManager.Initialized && _currentLobby.IsValid())
            SteamMatchmaking.LeaveLobby(_currentLobby);
        _currentLobby = CSteamID.Nil;
    }

    public override void OnStopClient()
    {
        base.OnStopClient();
        if (SteamManager.Initialized && _currentLobby.IsValid())
            SteamMatchmaking.LeaveLobby(_currentLobby);
        _currentLobby = CSteamID.Nil;
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiGameManager",
        path: "Scripts\\Multi\\MultiGameManager.cs",
        name: "MultiGameManager.cs",
        description: `NetworkBehaviour replacement for GameManager in co-op. SyncVars replicate score and kills to all clients. Manages shared skill pool (sharedSkillPoints), synced EndGame → RpcEndGame, and QuitToLobby with a brief delay so clients receive the RPC before the host disconnects.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;
using UnityEngine.SceneManagement;
#if UNITY_EDITOR
using UnityEditor;
#endif

/// <summary>
/// Multiplayer replacement for GameManager.
/// Host is authoritative. Score, kills and wave state sync to client.
/// Add this to a "MultiGameManager" GameObject in each co-op scene (Game, Game2, Game3).
/// Leave the original GameManager in the scene for solo ? it is ignored when Mirror is active.
/// </summary>
public class MultiGameManager : NetworkBehaviour
{
    public static MultiGameManager Instance { get; private set; }

    [Header("Scene")]
    [SerializeField] private string mapMultiScene = "MapMulti";

    [Tooltip("Which zone this is, same as GameManager's Level Index: 0 = GameMulti, 1 = Game2Multi, 2 = Game3Multi
      ")]
    public int levelIndex = 0;

    [Header("Scoring")]
    public int pointsPerKill          = 100;
    public int headshotBonus          = 50;
    public int waveClearAccuracyBonus = 500;

    [Header("Hit Scoring (same as solo)")]
    public int bodyHitPoints = 10;
    [Range(0f, 1f)] public float limbHitMultiplier = 0.5f;
    public int headshotHitBonus = 25;

    // Points for one hit, worked out on the shooter's machine so their 2x points power-up counts
    public int HitPoints(HitType hitType)
    {
        int pts = hitType == HitType.Limb
            ? Mathf.RoundToInt(bodyHitPoints * limbHitMultiplier)
            : bodyHitPoints;
        if (hitType == HitType.Head) pts += headshotHitBonus;
        if (PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive) pts *= 2;
        return pts;
    }

    [Header("Grenade Drops")]
    public GameObject grenadeCratePrefab;
    [Range(0f, 1f)] public float grenadeDropChance  = 0.05f;
    public float grenadeDropHeight = 8f;

    // ?? Synced state ??????????????????????????????????????????????????????????

    [SyncVar(hook = nameof(OnScoreChanged))]
    public int score = 0;

    [SyncVar]
    public int zombiesKilled = 0;

    // ?? Local (each player tracks their own shot accuracy) ????????????????????
    public int shotsFired = 0;
    public int targetsHit = 0;

    // Capped at 100 like solo: one shot can count several hits (shotgun pellets on a crate,
    // a bullet passing through more than one target), which used to push it past 100%
    public float Accuracy => shotsFired == 0 ? 100f : Mathf.Min((targetsHit / (float)shotsFired) * 100f, 100f);

    // ?? Lifecycle ?????????????????????????????????????????????????????????????

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;

        // Score, skill points, the shared pause and the restart request must go to every
        // player. GameMulti had this component set to "Owner" in the Inspector, and a scene
        // object has no owner, so the joined player was never sent any of them.
        syncMode = SyncMode.Observers;

        // A zone always starts running. Without this, a restart asked for from a pause menu
        // carried the frozen clock into the reloaded zone and nothing ever released it.
        Time.timeScale = 1f;
        AudioListener.pause = false;
    }

    void OnDestroy()
    {
        if (Instance == this) Instance = null;
        StopSharingSkills();
    }

    // ?? Shared skills ?????????????????????????????????????????????????????????
    // Every skill either player owns or buys goes on this list, and every machine
    // applies whatever is on it. The other player's skills last for the match only.

    public readonly SyncList<string> sharedSkills = new SyncList<string>();
    private int  _appliedSkills;
    private bool _sharingSkills;

    public override void OnStartServer()
    {
        // Co-op skill points carry over between matches: the host starts from its saved pool
        sharedSkillPoints = PlayerPrefs.GetInt(PoolKey, 0);
        Debug.Log("[MultiGameManager] Started on host. Saved co-op skill points: " + sharedSkillPoints);
    }

    // Saved on every machine, so whoever hosts next carries on from the last pool they saw.
    // Separate from the solo skill points.
    const string PoolKey = "COOP_skill_points";

    public override void OnStartClient()
    {
        _seenResets = skillResets; // resets from before this machine joined are not replayed
        MultiLeaderboard.EnsureExists(); // looks up this zone's co-op board ready for the end of the match
        Debug.Log("[MultiGameManager] Started on this machine. Skill manager " +
                  (SkillTreeManager.Instance != null ? "present" : "MISSING"));
        TryBeginSharing();
    }

    // The skill manager may not exist yet when the zone starts; Update keeps trying until it does
    void TryBeginSharing()
    {
        if (_sharingSkills || !NetworkClient.ready) return;
        var stm = SkillTreeManager.Instance;
        if (stm == null) return;
        stm.BeginSharing();
        _sharingSkills = true;
        SkillTreeManager.SkillBought += OnLocalSkillBought;
        CmdShareSkills(stm.OwnedIds().ToArray());
        ApplyPool(sharedSkillPoints);
    }

    // ?? Shared skill points ???????????????????????????????????????????????????
    // One pool for the match: it starts at zero, every cleared wave adds a point, and
    // either player can spend it. Each player's own saved solo points are not touched.

    [SyncVar(hook = nameof(OnPoolChanged))]
    public int sharedSkillPoints = 0;

    private int _localPool; // what the skill store on this machine currently believes

    void OnPoolChanged(int oldVal, int newVal) => ApplyPool(newVal);

    void ApplyPool(int points)
    {
        _localPool = points;
        if (PlayerPrefs.GetInt(PoolKey, 0) != points)
        {
            PlayerPrefs.SetInt(PoolKey, points);
            PlayerPrefs.Save();
        }
        if (!_sharingSkills || SkillTreeManager.Instance == null) return;
        SkillTreeManager.Instance.skillPoints = points;
        if (SkillTreeUI.Instance != null && SkillTreeUI.Instance.IsOpen) SkillTreeUI.Instance.RefreshAll();
    }

    [Server]
    public void ServerAwardSkillPoint()
    {
        sharedSkillPoints++;
        Debug.Log("[MultiGameManager] Skill point awarded: shared skill points now " + sharedSkillPoints);
        ApplyPool(sharedSkillPoints);
    }

    [Command(requiresAuthority = false)]
    void CmdSpendSkillPoints(int cost)
    {
        if (cost <= 0) return;
        sharedSkillPoints = Mathf.Max(0, sharedSkillPoints - cost);
        ApplyPool(sharedSkillPoints);
    }

    public override void OnStopClient() => StopSharingSkills();

    void StopSharingSkills()
    {
        if (!_sharingSkills) return;
        _sharingSkills = false;
        SkillTreeManager.SkillBought -= OnLocalSkillBought;

        // On a restart the reloaded zone's manager may already be sharing. Ending it from the
        // old one would strip the shared skills off the new match, so leave it alone then.
        bool replaced = Instance != null && Instance != this;
        if (!replaced && SkillTreeManager.Instance != null) SkillTreeManager.Instance.EndSharing();
    }

    void OnLocalSkillBought(string id)
    {
        if (!NetworkClient.ready) return;
        CmdShareSkills(new[] { id });

        // The skill store has already taken the cost off on this machine; take it off the pool
        var stm = SkillTreeManager.Instance;
        if (stm == null) return;
        int cost = _localPool - stm.skillPoints;
        _localPool = stm.skillPoints;
        if (cost > 0) CmdSpendSkillPoints(cost);
    }

    [Command(requiresAuthority = false)]
    void CmdShareSkills(string[] ids)
    {
        if (ids == null) return;
        foreach (string id in ids)
            if (!string.IsNullOrEmpty(id) && !sharedSkills.Contains(id)) sharedSkills.Add(id);
    }

    /// <summary>A player pressed Reset in the skill store: clear the match's skills for both players.</summary>
    public void ResetSharedSkills()
    {
        if (_sharingSkills && NetworkClient.ready) CmdResetSkills();
    }

    [Command(requiresAuthority = false)]
    void CmdResetSkills()
    {
        Debug.Log("[MultiGameManager] Skills reset for both players.");
        sharedSkills.Clear();
        skillResets++;
        sharedSkillPoints = 0; // same as a solo reset: the points go too
        ApplyPool(0);
    }

    // Goes up by one each time a player resets the skills, so every machine knows to do the same
    [SyncVar]
    public int skillResets = 0;
    private int _seenResets;

    void ApplySharedSkills()
    {
        if (!_sharingSkills) return;
        var stm = SkillTreeManager.Instance;
        if (stm == null) return;

        // Someone reset the skills: drop them all on this machine too, and from this player's
        // saved progress, so they don't come back on the next restart or match
        if (skillResets != _seenResets || sharedSkills.Count < _appliedSkills)
        {
            _seenResets = skillResets;
            _appliedSkills = 0;
            stm.ClearUnlocks(true);
            stm.skillPoints = sharedSkillPoints;
            Debug.Log("[MultiGameManager] Skills reset applied on this machine.");
            if (SkillTreeUI.Instance != null && SkillTreeUI.Instance.IsOpen) SkillTreeUI.Instance.RefreshAll();
        }

        if (_appliedSkills >= sharedSkills.Count) return;

        while (_appliedSkills < sharedSkills.Count)
            stm.ApplyShared(sharedSkills[_appliedSkills++]);

        WeaponManager.Instance?.NotifyHUD();
        if (SkillTreeUI.Instance != null && SkillTreeUI.Instance.IsOpen) SkillTreeUI.Instance.RefreshAll();
    }

#if UNITY_EDITOR
    protected override void OnValidate()
    {
        // Suppress Mirror's "requires NetworkIdentity" editor warning.
        // NetworkIdentity is added manually in the co-op scenes only.
    }
#endif

    // ?? Shared pause ??????????????????????????????????????????????????????????
    // If either player has the pause menu or the skill store open, the game is
    // paused on both machines. It resumes when nobody has a menu open.

    [SyncVar]
    public bool sharedPause = false;

    // True while a player has the skill store open (as opposed to the pause menu)
    [SyncVar]
    public bool someoneInSkillMenu = false;

    const int MenuNone = 0, MenuPause = 1, MenuSkill = 2;

    // connection id ? which menu that player has open
    private readonly System.Collections.Generic.Dictionary<int, int> _openMenus = new();
    private readonly System.Collections.Generic.List<int> _gone = new();
    private int  _reportedLocalMenu = MenuNone;
    private bool _wasSharedPause;

    static int LocalMenu =>
        SkillTreeUI.Instance != null && SkillTreeUI.Instance.IsOpen ? MenuSkill
        : PauseMenu.IsPaused ? MenuPause
        : MenuNone;

    void Update()
    {
        if (!_sharingSkills && isClient) TryBeginSharing();
        ApplySharedSkills();

        // Tell the host whenever my own menu opens, closes or changes
        int localMenuType = LocalMenu;
        bool localMenu = localMenuType != MenuNone;
        if (localMenuType != _reportedLocalMenu && NetworkClient.ready)
        {
            _reportedLocalMenu = localMenuType;
            CmdSetMenu(localMenuType);
        }

        if (isServer)
        {
            // Forget players who have left, so a disconnect can't leave the game paused
            _gone.Clear();
            bool skill = false;
            foreach (var kv in _openMenus)
            {
                if (!NetworkServer.connections.ContainsKey(kv.Key)) _gone.Add(kv.Key);
                else if (kv.Value == MenuSkill) skill = true;
            }
            foreach (int id in _gone) _openMenus.Remove(id);

            // Notice when the other player drops out of the match
            int players = NetworkServer.connections.Count;
            if (_lastPlayerCount >= 2 && players < 2)
            {
                _disconnectNoticeUntil = Time.unscaledTime + DisconnectNoticeSeconds;
                restartRequested = false; // nobody left to have asked for it
            }
            _lastPlayerCount = players;

            bool anyone = _openMenus.Count > 0;
            if (sharedPause != anyone) sharedPause = anyone;
            if (someoneInSkillMenu != skill) someoneInSkillMenu = skill;
        }

        // Hold time stopped while anyone has a menu open; release it when the last one closes
        if (sharedPause)
        {
            if (Time.timeScale != 0f) Time.timeScale = 0f;
        }
        else if (_wasSharedPause && !localMenu && !_ended)
        {
            Time.timeScale = 1f;
        }
        if (_wasSharedPause != sharedPause)
            Debug.Log("[MultiGameManager] Shared pause " + (sharedPause ? "ON" : "OFF") +
                      (sharedPause ? (someoneInSkillMenu ? " (skill menu)" : " (pause menu)") : ""));
        _wasSharedPause = sharedPause;

        if (_ended) HandleEndScreen();

        // The UFO flies on unscaled time, so it needs its own pause flag
        if (UFOSpawner.Instance != null) UFOSpawner.Instance.Paused = sharedPause || localMenu;

        // The host answers a restart request from the other player
        if (isServer && restartRequested)
        {
            bool yes = Input.GetKeyDown(KeyCode.Y) || (!localMenu && Input.GetKeyDown(KeyCode.JoystickButton0));
            bool no  = Input.GetKeyDown(KeyCode.N) || (!localMenu && Input.GetKeyDown(KeyCode.JoystickButton1))
                    || Time.unscaledTime - _restartAskedAt > RestartAskSeconds;
            if (yes) ServerRestart();
            else if (no) restartRequested = false;
        }

        // One banner: a restart request comes first, otherwise tell the player who
        // didn't open a menu why the game has stopped
        string notice = null;
        if (restartRequested)
            notice = isServer ? "OTHER PLAYER WANTS TO RESTART\\nY / A = YES      N / B = NO"
                              : "WAITING FOR HOST TO ACCEPT RESTART";
        else if (sharedPause && !localMenu)
            notice = someoneInSkillMenu ? "OTHER PLAYER IN SKILL MENU" : "PAUSED BY OTHER PLAYER";
        else if (Time.unscaledTime < _disconnectNoticeUntil)
            notice = "PLAYER 2 DISCONNECTED";
        ShowNotice(notice);
    }

    private int _lastPlayerCount;
    private float _disconnectNoticeUntil = -1f;
    const float DisconnectNoticeSeconds = 6f;

    private GameObject _pausedNotice;
    private UnityEngine.UI.Text _pausedNoticeText;

    void ShowNotice(string message)
    {
        bool show = message != null;
        if (show && _pausedNoticeText != null) _pausedNoticeText.text = message;

        if (_pausedNotice == null)
        {
            if (!show) return;

            _pausedNotice = new GameObject("PausedByOtherPlayer");
            _pausedNotice.transform.SetParent(transform, false);
            var canvas = _pausedNotice.AddComponent<Canvas>();
            canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            canvas.sortingOrder = 500;
            var scaler = _pausedNotice.AddComponent<UnityEngine.UI.CanvasScaler>();
            scaler.uiScaleMode = UnityEngine.UI.CanvasScaler.ScaleMode.ScaleWithScreenSize;
            scaler.referenceResolution = new Vector2(1920f, 1080f);

            var band = new GameObject("Band");
            band.transform.SetParent(_pausedNotice.transform, false);
            var bandImg = band.AddComponent<UnityEngine.UI.Image>();
            bandImg.color = new Color(0f, 0f, 0f, 0.7f);
            bandImg.raycastTarget = false;
            var bandRect = band.GetComponent<RectTransform>();
            bandRect.anchorMin = new Vector2(0f, 0.5f);
            bandRect.anchorMax = new Vector2(1f, 0.5f);
            bandRect.pivot = new Vector2(0.5f, 0.5f);
            bandRect.sizeDelta = new Vector2(0f, 140f);
            bandRect.anchoredPosition = new Vector2(0f, 120f);

            var label = new GameObject("Label");
            label.transform.SetParent(band.transform, false);
            var text = label.AddComponent<UnityEngine.UI.Text>();
            text.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
            text.text = message;
            _pausedNoticeText = text;
            text.fontSize = 46;
            text.fontStyle = FontStyle.Bold;
            text.alignment = TextAnchor.MiddleCenter;
            text.color = Color.white;
            text.raycastTarget = false;
            var textRect = label.GetComponent<RectTransform>();
            textRect.anchorMin = Vector2.zero;
            textRect.anchorMax = Vector2.one;
            textRect.offsetMin = Vector2.zero;
            textRect.offsetMax = Vector2.zero;
        }

        if (_pausedNotice.activeSelf != show) _pausedNotice.SetActive(show);
    }

    [Command(requiresAuthority = false)]
    void CmdSetMenu(int menu, NetworkConnectionToClient sender = null)
    {
        if (sender == null) return;
        Debug.Log("[MultiGameManager] Player " + sender.connectionId + " menu state: " +
                  (menu == MenuSkill ? "skill menu" : menu == MenuPause ? "pause menu" : "closed"));
        if (menu == MenuNone) _openMenus.Remove(sender.connectionId);
        else                  _openMenus[sender.connectionId] = menu;
    }

    // ?? Score hooks ???????????????????????????????????????????????????????????

    void OnScoreChanged(int oldVal, int newVal)
    {
        // Update HUD on all clients
        MultiHUD.Instance?.UpdateScore(newVal);
    }

    // ?? Server-side scoring (called by host or via Cmd from client) ???????????

    [Server]
    public void ServerAddScore(int points)
    {
        score += points;
    }

    [Server]
    public void ServerRegisterKill(bool isHeadshot, NetworkConnectionToClient shooter = null)
    {
        zombiesKilled++;
        int pts = pointsPerKill;
        if (isHeadshot) pts += headshotBonus;
        // Double points is shared, so the host's own timer decides for everyone
        if (PowerUpManager.Instance != null && PowerUpManager.Instance.DoublePointsActive) pts *= 2;
        score += pts;
        CountMultiKill(shooter);
        // Each player keeps their own streak; misses already reset it on their own machine
        if (shooter != null) TargetStreakKill(shooter);
        else RpcStreakKillAll();
    }

    [TargetRpc]
    void TargetStreakKill(NetworkConnectionToClient target) => AddStreakKill();

    [ClientRpc]
    void RpcStreakKillAll() => AddStreakKill();

    static void AddStreakKill()
    {
        if (KillStreakTracker.Instance != null) KillStreakTracker.Instance.RegisterKill();
    }

    // Multi-kill: two or more kills by the same shooter in one frame (a piercing shot or
    // a grenade). Solo counts kills per shot; here kills land on the host one by one, so
    // they are grouped by frame and shooter instead.
    int _burstFrame = -1, _burstShooter = -2, _burstKills;
    public int multiKillBonusPerKill = 200;

    [Server]
    void CountMultiKill(NetworkConnectionToClient shooter)
    {
        int id = shooter != null ? shooter.connectionId : -1;
        if (Time.frameCount != _burstFrame || id != _burstShooter)
        {
            _burstFrame = Time.frameCount;
            _burstShooter = id;
            _burstKills = 0;
        }
        _burstKills++;
        if (_burstKills < 2) return;

        int perKill = multiKillBonusPerKill;
        var stm = SkillTreeManager.Instance;
        if (stm != null && stm.multiKillBonusUnlocked) perKill += stm.multiKillBonusExtra;
        // Second kill pays for both; each one after pays for itself
        int bonus = (_burstKills == 2 ? 2 : 1) * perKill;
        score += bonus;
        int total = _burstKills * perKill;
        if (shooter != null) TargetMultiKill(shooter, total);
        else RpcMultiKillAll(total);
    }

    [TargetRpc]
    void TargetMultiKill(NetworkConnectionToClient target, int total) => ShowMultiKill(total);

    [ClientRpc]
    void RpcMultiKillAll(int total) => ShowMultiKill(total);

    static void ShowMultiKill(int total)
    {
        var popup = Object.FindFirstObjectByType<WavePopup>();
        if (popup != null) popup.ShowMessage("MULTI-KILL! +" + total.ToString("N0"));
        Narrator.Say("multi_kill");
    }

    [Server]
    public void ServerRegisterWaveClear(float accuracy)
    {
        int bonus = Mathf.RoundToInt(waveClearAccuracyBonus * (accuracy / 100f));
        score += bonus;
    }

    // Client calls this when they land a kill
    [Command(requiresAuthority = false)]
    public void CmdRegisterKill(bool isHeadshot)
    {
        ServerRegisterKill(isHeadshot);
    }

    [Command(requiresAuthority = false)]
    public void CmdAddScore(int points)
    {
        ServerAddScore(points);
    }

    // ?? Grenade drop (host only) ??????????????????????????????????????????????

    [Server]
    public void TryDropGrenadeCrate(Vector3 position)
    {
        GameObject prefab = NetworkedGrenadeCrate();
        if (prefab == null) return;
        if (Random.value > grenadeDropChance) return;
        Vector3 spawnPos = position + Vector3.up * grenadeDropHeight;
        var crate = Instantiate(prefab, spawnPos, Quaternion.identity);
        NetworkServer.Spawn(crate);
    }

    // A shot power-up crate: both players get it at the same time
    [Command(requiresAuthority = false)]
    public void CmdPowerUp(bool points) => RpcPowerUp(points);

    [ClientRpc]
    void RpcPowerUp(bool points)
    {
        if (PowerUpManager.Instance == null) return;
        if (points) PowerUpManager.Instance.ActivateDoublePoints();
        else PowerUpManager.Instance.ActivateDoubleDamage();
    }

    // UFO power-up crate: Blue = double damage, Red = double points. One networked crate,
    // taken from the network manager's registered prefabs, so both players see the same one.
    [Server]
    public void ServerDropPowerCrate(Vector3 position, bool points)
    {
        GameObject prefab = null;
        if (NetworkManager.singleton != null)
            foreach (var p in NetworkManager.singleton.spawnPrefabs)
            {
                if (p == null) continue;
                bool match = points ? p.GetComponentInChildren<DoublePointsCrate>(true) != null
                                    : p.GetComponentInChildren<DoubleDamageCrate>(true) != null;
                if (match) { prefab = p; break; }
            }
        if (prefab == null)
        {
            Debug.LogError("[MultiGameManager] No co-op " + (points ? "double points" : "double damage") +
                           " crate found. Add " + (points ? "Crate1 Red Multi" : "Crate1 Blue Multi") +
                           " to the network manager's Registered Spawnable Prefabs.");
            return;
        }
        NetworkServer.Spawn(Instantiate(prefab, position, Quaternion.identity));
    }

    private GameObject _networkedCrate;

    // The zone scenes point at the solo crate, which can't be sent over the network, so it
    // only ever appeared for the host. Use it only if it is a network prefab; otherwise take
    // the co-op grenade crate from the network manager's registered prefabs.
    GameObject NetworkedGrenadeCrate()
    {
        if (_networkedCrate != null) return _networkedCrate;

        if (grenadeCratePrefab != null && grenadeCratePrefab.GetComponent<NetworkIdentity>() != null)
            return _networkedCrate = grenadeCratePrefab;

        if (NetworkManager.singleton != null)
            foreach (var p in NetworkManager.singleton.spawnPrefabs)
                if (p != null && p.GetComponentInChildren<GrenadeCrate>(true) != null)
                    return _networkedCrate = p;

        Debug.LogError("[MultiGameManager] No co-op grenade crate found. Add Crate1 Multi to the network manager's
       Registered Spawnable Prefabs.");
        return null;
    }

    // Removes a networked pickup for everyone once a player has collected it
    [Command(requiresAuthority = false)]
    public void CmdDestroyObject(NetworkIdentity target)
    {
        if (target != null) NetworkServer.Destroy(target.gameObject);
    }

    // ?? End game ??????????????????????????????????????????????????????????????

    private bool _serverEnded;

    [Server]
    public void EndGame(bool playerWon)
    {
        if (_serverEnded) return; // several zombies can reach the players at once
        _serverEnded = true;

        var waves = MultiWaveManager.Instance;
        int total = waves != null ? waves.waves.Count : 0;
        int done  = waves != null ? (playerWon ? waves.currentWaveIndex : waves.currentWaveIndex - 1) : 0;
        RpcEndGame(playerWon, score, zombiesKilled, Mathf.Clamp(done, 0, total), total);
    }

    // The co-op score is one shared total, so it is not sent to any leaderboard.
    // Both players get the result screen; nobody is sent back to the lobby until they choose.
    [ClientRpc]
    void RpcEndGame(bool playerWon, int finalScore, int kills, int wavesDone, int wavesTotal)
    {
        if (_ended) return;
        _ended = true;
        _endShownAt = Time.unscaledTime;
        Time.timeScale = 0f;
        AudioListener.pause = false;
        BuildEndScreen(playerWon, finalScore, kills, wavesDone, wavesTotal);

        // The shared score goes on the co-op board for this zone (never the solo boards).
        // Only the host uploads it, with the other player's name attached, so a team is one row.
        if (finalScore > 0 && isServer)
        {
            MultiLeaderboard.EnsureExists();
            MultiLeaderboard.Instance?.SubmitScore(finalScore);
        }
    }

    private bool _ended;
    private float _endShownAt;
    private GameObject _endScreen;

    void BuildEndScreen(bool playerWon, int finalScore, int kills, int wavesDone, int wavesTotal)
    {
        _endScreen = new GameObject("CoopEndScreen");
        _endScreen.transform.SetParent(transform, false);
        var canvas = _endScreen.AddComponent<Canvas>();
        canvas.renderMode = RenderMode.ScreenSpaceOverlay;
        canvas.sortingOrder = 400; // under the restart / pause banner
        var scaler = _endScreen.AddComponent<UnityEngine.UI.CanvasScaler>();
        scaler.uiScaleMode = UnityEngine.UI.CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1920f, 1080f);

        var dim = new GameObject("Dim");
        dim.transform.SetParent(_endScreen.transform, false);
        var dimImg = dim.AddComponent<UnityEngine.UI.Image>();
        dimImg.color = new Color(0f, 0f, 0f, 0.8f);
        dimImg.raycastTarget = false;
        Stretch(dim.GetComponent<RectTransform>());

        AddEndText(playerWon ? "YOU WIN!" : "GAME OVER", 110, FontStyle.Bold,
            playerWon ? new Color(0.5f, 1f, 0.5f) : new Color(1f, 0.3f, 0.3f), 300f);

        AddEndText(
            "Score: " + finalScore.ToString("N0") + "\\n\\n" +
            "Waves Completed: " + wavesDone + " / " + wavesTotal + "\\n" +
            "Zombies Killed: " + kills + "\\n" +
            "Shots Fired: " + shotsFired + "\\n" +
            "Accuracy: " + Accuracy.ToString("F1") + "%",
            48, FontStyle.Normal, Color.white, 30f);

        _lobbyButton = AddEndButton("RETURN TO LOBBY\\n<size=24>ENTER / A</size>", -330f);
        _againButton = AddEndButton("PLAY AGAIN\\n<size=24>R / X</size>", 330f);

        // The buttons are clicked with the mouse, so it has to be free and visible
        Cursor.lockState = CursorLockMode.None;
        Cursor.visible = true;
    }

    private UnityEngine.UI.Image _lobbyButton;
    private UnityEngine.UI.Image _againButton;
    static readonly Color EndButtonColor = new Color(0.15f, 0.15f, 0.15f, 0.95f);
    static readonly Color EndButtonHover = new Color(0.45f, 0.35f, 0.1f, 1f);

    UnityEngine.UI.Image AddEndButton(string label, float x)
    {
        var go = new GameObject("Button");
        go.transform.SetParent(_endScreen.transform, false);
        var img = go.AddComponent<UnityEngine.UI.Image>();
        img.color = EndButtonColor;
        img.raycastTarget = false;
        var rect = go.GetComponent<RectTransform>();
        rect.anchorMin = rect.anchorMax = new Vector2(0.5f, 0.5f);
        rect.sizeDelta = new Vector2(560f, 130f);
        rect.anchoredPosition = new Vector2(x, -250f); // clear of the narrator box and the HUD strip

        var textGo = new GameObject("Label");
        textGo.transform.SetParent(go.transform, false);
        var text = textGo.AddComponent<UnityEngine.UI.Text>();
        text.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        text.supportRichText = true;
        text.text = label;
        text.fontSize = 40;
        text.fontStyle = FontStyle.Bold;
        text.alignment = TextAnchor.MiddleCenter;
        text.color = new Color(1f, 0.85f, 0.3f);
        text.raycastTarget = false;
        Stretch(textGo.GetComponent<RectTransform>());
        return img;
    }

    // The buttons are checked by hand: the zone has no uGUI event system, and adding one
    // would change how the rest of the HUD takes input
    static bool MouseOver(UnityEngine.UI.Image button) =>
        button != null && RectTransformUtility.RectangleContainsScreenPoint(button.rectTransform, Input.mousePosit
      ion, null);

    void AddEndText(string content, int size, FontStyle style, Color color, float y)
    {
        var go = new GameObject("Text");
        go.transform.SetParent(_endScreen.transform, false);
        var text = go.AddComponent<UnityEngine.UI.Text>();
        text.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        text.text = content;
        text.fontSize = size;
        text.fontStyle = style;
        text.alignment = TextAnchor.MiddleCenter;
        text.color = color;
        text.raycastTarget = false;
        text.horizontalOverflow = HorizontalWrapMode.Overflow;
        text.verticalOverflow = VerticalWrapMode.Overflow;
        var rect = go.GetComponent<RectTransform>();
        rect.anchorMin = rect.anchorMax = new Vector2(0.5f, 0.5f);
        rect.sizeDelta = new Vector2(1600f, 300f);
        rect.anchoredPosition = new Vector2(0f, y);
    }

    static void Stretch(RectTransform rect)
    {
        rect.anchorMin = Vector2.zero;
        rect.anchorMax = Vector2.one;
        rect.offsetMin = Vector2.zero;
        rect.offsetMax = Vector2.zero;
    }

    // Keeps the match frozen behind the result screen and reads the two choices
    void HandleEndScreen()
    {
        if (Time.timeScale != 0f) Time.timeScale = 0f;

        // Something else may hide or lock the mouse again; keep it usable for the buttons
        if (Cursor.lockState != CursorLockMode.None) Cursor.lockState = CursorLockMode.None;
        if (!Cursor.visible) Cursor.visible = true;

        bool overLobby = MouseOver(_lobbyButton);
        bool overAgain = MouseOver(_againButton);
        if (_lobbyButton != null) _lobbyButton.color = overLobby ? EndButtonHover : EndButtonColor;
        if (_againButton != null) _againButton.color = overAgain ? EndButtonHover : EndButtonColor;

        if (Time.unscaledTime - _endShownAt < 1f) return;   // don't act on a button held from the fight
        if (restartRequested) return;                        // the host is answering a restart request

        bool click = Input.GetMouseButtonDown(0);
        if (Input.GetKeyDown(KeyCode.Return) || Input.GetKeyDown(KeyCode.KeypadEnter) || Input.GetKeyDown(KeyCode.
      JoystickButton0) || (click && overLobby))
            LeaveMatch();
        else if (Input.GetKeyDown(KeyCode.R) || Input.GetKeyDown(KeyCode.JoystickButton2) || (click && overAgain))
            RestartMatch();
    }

    /// <summary>
    /// Leave the match from either machine. The host takes everyone back to the lobby;
    /// a joined player just disconnects and returns to the lobby alone.
    /// </summary>
    public void LeaveMatch()
    {
        Time.timeScale = 1f; // the pause menu leaves the game frozen otherwise
        if (NetworkServer.active)
        {
            QuitToLobby();
        }
        else
        {
            StopNetwork();
            SceneManager.LoadScene(mapMultiScene);
        }
    }

    /// <summary>
    /// Restart the current zone for both players. The host restarts straight away;
    /// the other player's request has to be accepted by the host first.
    /// </summary>
    public void RestartMatch()
    {
        Time.timeScale = 1f;
        if (NetworkServer.active) ServerRestart();
        else CmdRestart();
    }

    [SyncVar]
    public bool restartRequested = false;

    private float _restartAskedAt;
    const float RestartAskSeconds = 15f; // no answer counts as no

    [Command(requiresAuthority = false)]
    void CmdRestart()
    {
        restartRequested = true;
        _restartAskedAt = Time.unscaledTime;
    }

    [Server]
    void ServerRestart()
    {
        if (ShooterNetworkManager.singleton == null) return;
        restartRequested = false;
        RpcPrepareRestart();
        // Reloads the zone for everyone; each player gets a fresh player object when it loads
        ShooterNetworkManager.singleton.StartMatch(SceneManager.GetActiveScene().name);
    }

    [ClientRpc]
    void RpcPrepareRestart()
    {
        Time.timeScale = 1f; // whoever had a menu open must not carry the pause into the new run
    }

    [Server]
    public void QuitToLobby()
    {
        RpcQuitToLobby();
    }

    [ClientRpc]
    void RpcQuitToLobby()
    {
        Time.timeScale = 1f;
        // The host runs this the moment it is sent; wait briefly so the message reaches player 2
        // before the host shuts the connection
        if (isServer) { StartCoroutine(LeaveAfterSend()); return; }
        StopNetwork();
        SceneManager.LoadScene(mapMultiScene);
    }

    System.Collections.IEnumerator LeaveAfterSend()
    {
        yield return new WaitForSecondsRealtime(0.3f);
        StopNetwork();
        SceneManager.LoadScene(mapMultiScene);
    }

    static void StopNetwork()
    {
        ShooterNetworkManager.LeavingOnPurpose = true;
        if (NetworkServer.active)
            NetworkManager.singleton?.StopHost();
        else
            NetworkManager.singleton?.StopClient();
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiWaveManager",
        path: "Scripts\\Multi\\MultiWaveManager.cs",
        name: "MultiWaveManager.cs",
        description: `Host-authoritative wave spawner for co-op. Spawns 2× the solo enemy count, maintains _waveZombies list for alive tracking, and syncs the UFO encounter via RpcStartUFO/ServerSpawnAlien so both clients see it.`,
        code: `#if MULTI_BUILD
using Mirror;
using System.Collections;
using System.Collections.Generic;
using UnityEngine;

/// <summary>
/// Multiplayer wave spawner. Runs on the host only.
/// Syncs wave number to all clients so HUDs stay in sync.
/// Spawns 2x enemies compared to solo.
/// Add to the same GameObject as MultiGameManager in co-op scenes.
/// </summary>
public class MultiWaveManager : NetworkBehaviour
{
    public static MultiWaveManager Instance { get; private set; }

    [System.Serializable]
    public class Wave
    {
        public int   enemyCount  = 5;
        public float spawnDelay  = 0.5f;
        public GameObject zombiePrefabOverride;
        public bool  includeBossInMix  = false;
        [Range(0f, 1f)] public float bossSpawnChance = 0.2f;
        public GameObject bossPrefab;
    }

    public List<Wave>      waves           = new();
    public ZombieSpawner   spawner;          // reuse the existing ZombieSpawner
    public float           timeBetweenWaves = 3f;
    public WavePopup       wavePopup;

    [SyncVar(hook = nameof(OnWaveChanged))]
    public int currentWaveIndex = 0;

    private bool waveActive  = false;
    private bool isSpawning  = false;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

#if UNITY_EDITOR
    protected override void OnValidate() { }
#endif

    void Start() => TakeOverFromSolo();

    private bool _tookOver;

    // Mirror can call OnStartServer before Start, so both run this; only the first call does anything
    void TakeOverFromSolo()
    {
        if (_tookOver) return;
        _tookOver = true;

        // Stop WaveManager from running its own waves in co-op
        if (WaveManager.Instance != null)
        {
            WaveManager.Instance.StopAllCoroutines();
            WaveManager.Instance.enabled = false;
        }

        // Auto-copy waves and spawner from solo WaveManager if not set in Inspector
        if (WaveManager.Instance != null)
        {
            if (waves.Count == 0)
            {
                foreach (var w in WaveManager.Instance.waves)
                    waves.Add(new Wave
                    {
                        enemyCount           = w.enemyCount,
                        spawnDelay           = w.spawnDelay,
                        zombiePrefabOverride = w.zombiePrefabOverride,
                        includeBossInMix     = w.includeBossInMix,
                        bossSpawnChance      = w.bossSpawnChance,
                        bossPrefab           = w.bossPrefab,
                    });
                Debug.Log("[MultiWaveManager] Copied " + waves.Count + " waves from WaveManager.");
            }

            if (spawner == null)
                spawner = WaveManager.Instance.spawner;
        }
    }

    public override void OnStartServer()
    {
        TakeOverFromSolo();
        StartCoroutine(StartNextWave());
    }

    void Update()
    {
        if (!isServer) return;
        if (Time.timeScale == 0f) return;
        if (waveActive && !isSpawning && AliveZombies() <= 0)
        {
            if (spawner != null) { spawner.ActiveZombieCount = 0; spawner.activeZombies.Clear(); }
            waveActive = false;
            if (MultiGameManager.Instance == null)
                Debug.LogError("[MultiWaveManager] Wave cleared but there is no MultiGameManager: no score or skil
      l point given.");
            if (MultiGameManager.Instance != null)
                MultiGameManager.Instance.ServerRegisterWaveClear(
                    MultiGameManager.Instance.Accuracy);

            // Same as solo: one skill point for every cleared wave, into the shared pool
            MultiGameManager.Instance?.ServerAwardSkillPoint();

            if (currentWaveIndex < waves.Count) TrySpawnSharedUFO();

            if (currentWaveIndex < waves.Count)
                StartCoroutine(StartNextWave());
            else
                MultiGameManager.Instance?.EndGame(true);
        }
    }

    // ?? UFO ?????????????????????????????????????????????????????????????????
    // Same rule as solo: a chance of a UFO after each cleared wave. The host picks the
    // spot and direction, then every machine flies its own copy along the same path.

    [Server]
    void TrySpawnSharedUFO()
    {
        var ufoSpawner = UFOSpawner.Instance;
        if (ufoSpawner == null || spawner == null) return;
        if (spawner.spawnZones == null || spawner.spawnZones.Length == 0) return;
        if (Random.value > ufoSpawner.spawnChancePerWave) return;

        Vector3 drop = spawner.spawnZones[Random.Range(0, spawner.spawnZones.Length)].GetRandomPoint();
        drop = ufoSpawner.KeepInFrontOfPlayer(drop);
        Vector2 d = Random.insideUnitCircle.normalized;
        RpcStartUFO(drop, new Vector3(d.x, 0f, d.y), Mathf.Max(1, currentWaveIndex), Random.value);
    }

    [ClientRpc]
    void RpcStartUFO(Vector3 drop, Vector3 incomingDir, int wave, float crateRoll)
    {
        var ufoSpawner = UFOSpawner.Instance;
        if (ufoSpawner == null) return;
        ufoSpawner.sharedCrateRoll = crateRoll;
        ufoSpawner.SharedAlienSpawn = isServer ? ServerSpawnAlien : null;
        ufoSpawner.StartSharedUFO(drop, incomingDir, wave);
    }

    // The alien is a networked zombie: the host creates it and it appears for everyone
    void ServerSpawnAlien(Vector3 position)
    {
        if (!isServer || UFOSpawner.Instance == null) return;
        GameObject prefab = MultiAlienPrefab();
        if (prefab == null)
        {
            Debug.LogError("[MultiWaveManager] No multiplayer alien found. Add AlienMulti to the network manager's
       Registered Spawnable Prefabs.");
            return;
        }

        var alien = Instantiate(prefab, position, Quaternion.identity);
        var mzh = alien.GetComponent<MultiZombieHealth>();
        _waveZombies.Add(mzh); // must be killed before the next wave can be cleared

        // Alien Bounty skill: killing the alien adds a point to the shared pool.
        // Skills are shared, so the host has it if either player owns it.
        if (mzh != null)
        {
            // Paid once, even if a death notification ever arrives twice
            bool paid = false;
            mzh.onDeath += () =>
            {
                if (paid) return;
                paid = true;
                var stm = SkillTreeManager.Instance;
                if (stm != null && stm.alienBountyUnlocked)
                    MultiGameManager.Instance?.ServerAwardSkillPoint();
            };
        }
        NetworkServer.Spawn(alien);
    }

    // The UFO Spawner in the zone scenes points at the solo alien, which can't be used in a
    // network game. Use it only if it is a multiplayer prefab; otherwise pick the multiplayer
    // alien out of the network manager's registered prefabs.
    GameObject MultiAlienPrefab()
    {
        GameObject fromSpawner = UFOSpawner.Instance != null ? UFOSpawner.Instance.alienPrefab : null;
        if (fromSpawner != null && fromSpawner.GetComponent<MultiZombieHealth>() != null)
            return fromSpawner;

        if (NetworkManager.singleton == null) return null;
        foreach (var p in NetworkManager.singleton.spawnPrefabs)
        {
            if (p == null || p.GetComponent<MultiZombieHealth>() == null) continue;
            if (p.name.IndexOf("alien", System.StringComparison.OrdinalIgnoreCase) >= 0) return p;
        }
        return null;
    }

    [Command(requiresAuthority = false)]
    public void CmdDamageUFO(int amount, Vector3 hitPoint)
    {
        RpcDamageUFO(amount, hitPoint);
    }

    [ClientRpc]
    void RpcDamageUFO(int amount, Vector3 hitPoint)
    {
        var ufo = FindFirstObjectByType<UFOHealth>();
        if (ufo == null || ufo.IsDead) return;

        ufo.ApplyDamage(amount, hitPoint);

        // The host's copy decides: when it dies, score it once and make sure every copy dies
        if (isServer && ufo.IsDead)
        {
            MultiGameManager.Instance?.ServerAddScore(ufo.scoreOnKill);
            RpcUFODestroyed(hitPoint);
        }
    }

    [ClientRpc]
    void RpcUFODestroyed(Vector3 hitPoint)
    {
        var ufo = FindFirstObjectByType<UFOHealth>();
        if (ufo != null && !ufo.IsDead) ufo.ApplyDamage(int.MaxValue / 2, hitPoint);
    }

    // The zombies of the current wave. The wave is over when none of them is left alive.
    // Counted directly from the zombies themselves, so a missed or doubled death
    // notification can't leave the wave stuck or end it early.
    private readonly List<MultiZombieHealth> _waveZombies = new();

    int AliveZombies()
    {
        int alive = 0;
        for (int i = _waveZombies.Count - 1; i >= 0; i--)
        {
            var z = _waveZombies[i];
            if (z == null || z.isDead) _waveZombies.RemoveAt(i);
            else alive++;
        }
        return alive;
    }

    [Server]
    IEnumerator StartNextWave()
    {
        if (currentWaveIndex >= waves.Count)
        {
            MultiGameManager.Instance?.EndGame(true);
            yield break;
        }

        Wave wave = waves[currentWaveIndex];

        // Tell all clients which wave is starting
        RpcShowWave(currentWaveIndex + 1);

        yield return new WaitForSeconds(timeBetweenWaves);

        isSpawning = true;
        currentWaveIndex++;

        // 2x enemies for multiplayer
        int spawnCount = wave.enemyCount * (GameManager.isTwoPlayer ? 2 : 1);
        for (int i = 0; i < spawnCount; i++)
        {
            if (spawner == null) break;

            GameObject prefab = (wave.includeBossInMix && Random.value < wave.bossSpawnChance)
                ? wave.bossPrefab
                : wave.zombiePrefabOverride;

            var zombie = spawner.SpawnZombie(prefab);

            if (zombie != null)
            {
                var mzh = zombie.GetComponent<MultiZombieHealth>();
                if (mzh == null)
                {
                    Debug.LogError("[MultiWaveManager] Zombie prefab is missing MultiZombieHealth component! Add i
      t in the Editor.", zombie);
                    spawner.ActiveZombieCount--;
                    spawner.activeZombies.Remove(zombie);
                    Destroy(zombie);
                    continue;
                }
                _waveZombies.Add(mzh);

                var captured = zombie;
                mzh.onDeath += () =>
                {
                    if (spawner.activeZombies.Remove(captured) && spawner.ActiveZombieCount > 0)
                        spawner.ActiveZombieCount--;
                };

                NetworkServer.Spawn(zombie);
            }

            yield return new WaitForSeconds(wave.spawnDelay);
        }

        isSpawning = false;
        waveActive = true;
    }

    void OnWaveChanged(int oldWave, int newWave)
    {
        // Clients update their HUD
        MultiHUD.Instance?.UpdateWave(newWave, waves.Count);
    }

    [ClientRpc]
    void RpcShowWave(int waveNumber)
    {
        wavePopup?.ShowWave(waveNumber);
        MultiHUD.Instance?.UpdateWave(waveNumber, waves.Count);
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiZombieHealth",
        path: "Scripts\\Multi\\MultiZombieHealth.cs",
        name: "MultiZombieHealth.cs",
        description: `NetworkBehaviour zombie health with SyncVar hp. CmdDealDamage validates hits server-side; ServerTakeDamage applies damage and broadcasts die/burn/knockback to all clients via RPCs.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;
using System;

/// <summary>
/// Networked zombie health. Host is authoritative.
/// Clients call CmdDealDamage ? host validates and applies.
/// Replaces ZombieHealth on zombies spawned in co-op scenes.
/// </summary>
public class MultiZombieHealth : NetworkBehaviour
{
    [SyncVar] public int  maxHealth = 100;
    [SyncVar(hook = nameof(OnHealthChanged))]
    private int _health;

    [SyncVar(hook = nameof(OnDeadChanged))]
    public bool isDead = false;

    public event Action onDeath;

#if UNITY_EDITOR
    protected override void OnValidate() { }
#endif

    void Awake()
    {
        syncInterval = 0f;
    }

    void Start()
    {
        if (isServer) _health = maxHealth;
    }

    // ?? Client fires, host validates ??????????????????????????????????????????

    [Command(requiresAuthority = false)]
    public void CmdDealDamage(int damage, bool isHeadshot, NetworkConnectionToClient sender = null)
    {
        if (isDead) return;
        ApplyDamage(damage, isHeadshot, sender);
    }

    [Server]
    void ApplyDamage(int damage, bool isHeadshot, NetworkConnectionToClient shooter = null)
    {
        if (isDead) return;
        _health -= damage;
        ShowHealthBar(_health); // the host's own screen; other machines get it when the value arrives
        if (_health <= 0)
        {
            _health  = 0;
            isDead   = true;
            Debug.Log($"[MultiZombieHealth] Died. MGM={(MultiGameManager.Instance != null ? "present" : "NULL")}")
      ;
            MultiGameManager.Instance?.ServerRegisterKill(isHeadshot, shooter);
            MultiGameManager.Instance?.TryDropGrenadeCrate(transform.position);
            // Notify wave manager before destroy so ActiveZombieCount is decremented first
            onDeath?.Invoke();
            RpcOnDeath(isHeadshot);
            StartCoroutine(DestroyAfterDelay(3f));
        }
    }

    System.Collections.IEnumerator DestroyAfterDelay(float delay)
    {
        yield return new WaitForSeconds(delay);
        NetworkServer.Destroy(gameObject);
    }

    // Also callable directly on server (e.g. grenade)
    [Server]
    public void ServerTakeDamage(int damage)
    {
        ApplyDamage(damage, false);
    }

    // ?? Sync hooks ????????????????????????????????????????????????????????????

    void OnHealthChanged(int oldHp, int newHp)
    {
        if (newHp >= oldHp) return; // the starting health being set is not damage

        // Visual feedback ? reuse existing damage number spawner if present
        var spawner = FindFirstObjectByType<DamageNumberSpawner>();
        spawner?.Spawn(oldHp - newHp, transform.position);

        ShowHealthBar(newHp);
    }

    // The zombie health bar, on every machine: whoever lands the hit, both players see it
    void ShowHealthBar(int hp)
    {
        if (HUDManager.Instance != null && maxHealth > 0)
            HUDManager.Instance.ShowZombieHealth(Mathf.Max(hp, 0), maxHealth);
    }

    void OnDeadChanged(bool wasAlive, bool nowDead)
    {
        if (nowDead) PlayDeath();
    }

    private bool _deathPlayed;

    // Starts the death animation on this machine. Safe to call more than once.
    void PlayDeath()
    {
        if (_deathPlayed) return;
        _deathPlayed = true;

        var walker = GetComponent<ZombieWalker>();
        if (walker != null) walker.enabled = false;

        var anim = GetComponent<Animator>();
        if (anim == null) return;
        // The zombie animators use a "Dead" bool (the same one solo play sets);
        // a trigger named "Dead" is supported too.
        foreach (var p in anim.parameters)
        {
            if (p.name != "Dead") continue;
            if (p.type == AnimatorControllerParameterType.Bool) anim.SetBool("Dead", true);
            else if (p.type == AnimatorControllerParameterType.Trigger) anim.SetTrigger("Dead");
            break;
        }
    }

    [ClientRpc]
    void RpcOnDeath(bool headshot)
    {
        // The headshot voice line: the weapon can't play it here because the kill is
        // decided on the host a moment after the shot, so it is sent with the death
        if (headshot)
        {
            var voice = GetComponentInChildren<HeadshotSound>();
            if (voice != null) voice.PlayHeadshot();
        }
        PlayDeath();
        foreach (Transform t in GetComponentsInChildren<Transform>())
            t.gameObject.layer = 2; // Ignore Raycast
        if (!isServer) onDeath?.Invoke(); // the host already fired it in ApplyDamage
    }

    // ?? Helmet ???????????????????????????????????????????????????????????????
    // Every helmet hit from either player is counted on the host's copy. When that
    // copy's helmet comes off, it comes off on every machine.

    [Command(requiresAuthority = false)]
    public void CmdHelmetHit(int durabilityCap)
    {
        var helmet = GetComponentInChildren<ZombieHelmet>();
        if (helmet == null || !helmet.IsOn) return;

        if (durabilityCap >= 0) helmet.CapDurability(durabilityCap); // armor pierce skill
        helmet.AbsorbHit();
        bool popped = !helmet.IsOn;

        // Same helmet points as solo: 1 for a hit, 5 for knocking it off
        MultiGameManager.Instance?.ServerAddScore(popped ? 5 : 1);
        if (popped) RpcHelmetPop();
    }

    [ClientRpc]
    void RpcHelmetPop()
    {
        var helmet = GetComponentInChildren<ZombieHelmet>();
        if (helmet != null) helmet.ForcePop();
    }

    // ?? Burn flames, shown on every machine ??????????????????????????????????

    [Command(requiresAuthority = false)]
    public void CmdShowBurn(float duration)
    {
        if (!isDead) RpcShowBurn(duration);
    }

    [ClientRpc]
    void RpcShowBurn(float duration)
    {
        var zh = GetComponent<ZombieHealth>();
        if (zh != null) zh.ShowBurnVisual(duration);
    }

    // ?? Burn / knockback helpers (called by MultiRaycastWeapon) ??????????????

    [Server]
    public void ServerApplyBurn(float dps, float duration)
    {
        StartCoroutine(BurnCoroutine(dps, duration));
    }

    System.Collections.IEnumerator BurnCoroutine(float dps, float duration)
    {
        float elapsed = 0f;
        while (elapsed < duration && !isDead)
        {
            yield return new WaitForSeconds(0.5f);
            elapsed += 0.5f;
            ApplyDamage(Mathf.RoundToInt(dps * 0.5f), false);
        }
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiZombieWalker",
        path: "Scripts\\Multi\\MultiZombieWalker.cs",
        name: "MultiZombieWalker.cs",
        description: `RequireComponent(Rigidbody) zombie AI that forces SyncDirection.ServerToClient so the host owns physics. Remote clients set Rigidbody to kinematic and just follow the replicated transform. Knockback() is server-only.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;

/// <summary>
/// Networked zombie movement. Runs physics only on the server.
/// Position/rotation sync to clients via NetworkTransform.
/// Replaces ZombieWalker logic in multiplayer ? disable ZombieWalker on the prefab
/// and add this alongside it, or let this coexist (it disables ZombieWalker on clients).
/// </summary>
[RequireComponent(typeof(Rigidbody))]
public class MultiZombieWalker : NetworkBehaviour
{
    public float speed           = 0.5f;
    public float killDistance    = 5f;
    public float fallThresholdY  = -10f;
    public float separationRadius   = 1.5f;
    public float separationStrength = 1.5f;
    public LayerMask separationMask;
    public float knockbackDecay = 8f;

    private Rigidbody  _rb;
    private Vector3    _spawnPosition;
    private Vector3    _knockback;
    private bool       _gameOverTriggered;
    private MultiZombieHealth _health;

#if UNITY_EDITOR
    protected override void OnValidate() { }
#endif

    void Awake()
    {
        _rb = GetComponent<Rigidbody>();

        // Zombies are driven by the host. If a network component on the prefab is left on
        // "Client To Server", Mirror treats the zombie as client-controlled, freezes its
        // physics on the host, and it never moves. Force every one to "Server To Client".
        foreach (var nb in GetComponents<NetworkBehaviour>())
            nb.syncDirection = SyncDirection.ServerToClient;
    }

    public override void OnStartServer()
    {
        _spawnPosition = transform.position;
        _rb.isKinematic = false;
        _rb.freezeRotation = true;
    }

    public override void OnStartClient()
    {
        // Clients don't drive physics ? make kinematic so NetworkTransform can move it
        if (!isServer)
        {
            _rb.isKinematic = true;
            // The network sync already smooths movement. Rigidbody interpolation on top of it
            // makes the two fight each other, which shows up as jitter.
            _rb.interpolation = RigidbodyInterpolation.None;
        }

        // Disable the solo ZombieWalker so it doesn't fight this script
        var solo = GetComponent<ZombieWalker>();
        if (solo != null) solo.enabled = false;
    }

    public void Knockback(Vector3 velocity)
    {
        if (!isServer) return;
        velocity.y = 0f;
        _knockback = velocity;
    }

    void FixedUpdate()
    {
        if (!isServer) return;
        if (_gameOverTriggered) return;

        // Dead zombies stop where they fall instead of sliding toward the player
        if (_health == null) _health = GetComponent<MultiZombieHealth>();
        if (_health != null && _health.isDead)
        {
            _rb.linearVelocity = new Vector3(0f, _rb.linearVelocity.y, 0f);
            return;
        }

        if (transform.position.y < fallThresholdY)
        {
            _rb.linearVelocity = Vector3.zero;
            transform.position = _spawnPosition;
            return;
        }

        Transform target = GetNearestPlayer();
        if (target == null) return;

        Vector3 targetPos = target.position;
        targetPos.y = transform.position.y;
        Vector3 dir = (targetPos - transform.position).normalized;

        // Separation
        Collider[] nearby = Physics.OverlapSphere(transform.position, separationRadius, separationMask);
        Vector3 separation = Vector3.zero;
        foreach (var col in nearby)
        {
            if (col.gameObject == gameObject) continue;
            if (col.GetComponentInParent<MultiZombieWalker>() == null) continue;
            Vector3 away = transform.position - col.transform.position;
            away.y = 0f;
            if (away.magnitude > 0.01f)
                separation += away.normalized * (1f - away.magnitude / separationRadius);
        }
        dir = (dir + separation * separationStrength).normalized;

        _rb.linearVelocity = new Vector3(
            dir.x * speed + _knockback.x,
            _rb.linearVelocity.y,
            dir.z * speed + _knockback.z);
        _knockback = Vector3.Lerp(_knockback, Vector3.zero, knockbackDecay * Time.fixedDeltaTime);

        if (dir.sqrMagnitude > 0.001f)
            _rb.MoveRotation(Quaternion.LookRotation(dir));

        float dist = Vector3.Distance(transform.position, target.position);
        if (dist <= killDistance)
        {
            _gameOverTriggered = true;
            MultiGameManager.Instance?.EndGame(false);
        }
    }

    // ?? Targets ?????????????????????????????????????????????????????????????
    // Every connected player's camera, whether or not that camera is switched on here.
    // (The host turns the other player's camera off, so Camera.allCameras would only
    // ever find the host and every zombie would chase the host.)
    static readonly System.Collections.Generic.List<Transform> _targets = new();
    static float _targetsBuiltAt = -1f;

    static System.Collections.Generic.List<Transform> PlayerTargets()
    {
        bool stale = _targetsBuiltAt < 0f || Time.time - _targetsBuiltAt > 0.5f || Time.time < _targetsBuiltAt;
        if (!stale)
            foreach (var t in _targets)
                if (t == null) { stale = true; break; }
        if (!stale) return _targets;

        _targets.Clear();
        foreach (var conn in NetworkServer.connections.Values)
        {
            if (conn == null || conn.identity == null) continue;
            var cam = conn.identity.GetComponentInChildren<Camera>(true);
            _targets.Add(cam != null ? cam.transform : conn.identity.transform);
        }
        _targetsBuiltAt = Time.time;
        return _targets;
    }

    static Transform _hostTarget;

    // Zombies always walk to the host, whoever else is in the match
    static Transform HostTarget()
    {
        if (_hostTarget != null) return _hostTarget;
        var conn = NetworkServer.localConnection;
        if (conn == null || conn.identity == null) return null;
        var cam = conn.identity.GetComponentInChildren<Camera>(true);
        return _hostTarget = cam != null ? cam.transform : conn.identity.transform;
    }

    Transform GetNearestPlayer()
    {
        Transform host = HostTarget();
        if (host != null) return host;

        // Host player not created yet: fall back to the nearest player or camera
        Transform nearest = null;
        float bestDist = float.MaxValue;
        foreach (var t in PlayerTargets())
        {
            if (t == null) continue;
            float d = Vector3.Distance(transform.position, t.position);
            if (d < bestDist) { bestDist = d; nearest = t; }
        }
        if (nearest != null) return nearest;

        // No player objects yet: fall back to whatever camera is rendering
        foreach (var c in Camera.allCameras)
        {
            float d = Vector3.Distance(transform.position, c.transform.position);
            if (d < bestDist) { bestDist = d; nearest = c.transform; }
        }
        return nearest;
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__NetworkPlayerSetup",
        path: "Scripts\\Multi\\NetworkPlayerSetup.cs",
        name: "NetworkPlayerSetup.cs",
        description: `On the networked player prefab: disables the remote player's camera, audio listener, and input components so they don't interfere with the local player. Relays grenades (CmdGrenade/RpcGrenade), tracers, and bullet-hole decals over the network. Smoothly interpolates the other player's crosshair position.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;

/// <summary>
/// Add to the player prefab root (PlayerMulti). Every machine has a copy of every player,
/// and each copy carries its own camera, audio listener and input scripts. This makes sure
/// only YOUR player's camera and controls are live on your machine.
/// The lists are optional ? left empty, everything is found automatically.
/// </summary>
public class NetworkPlayerSetup : NetworkBehaviour
{
    [Tooltip("Optional. Scripts that should only run for the local player. Empty = found automatically.")]
    public MonoBehaviour[] localOnlyComponents;

    [Tooltip("Optional. Cameras that should only render for the local player. Empty = all cameras under this playe
      r.")]
    public Camera[] localOnlyCameras;

    [Tooltip("Optional. Empty = all audio listeners under this player.")]
    public AudioListener[] localOnlyListeners;

    public override void OnStartClient()
    {
        // The local player is handled in OnStartLocalPlayer
        if (isLocalPlayer) return;
        Apply(false);
        // Otherwise the other player's pistol sits on top of your own gun and never changes
        foreach (var wm in GetComponentsInChildren<WeaponManager>(true))
            wm.HideAllModels();
    }

    public override void OnStartLocalPlayer()
    {
        Apply(true);
        // Both players' copies set this when they wake; it must point at mine
        var myWeapons = GetComponentInChildren<WeaponManager>(true);
        if (myWeapons != null) { WeaponManager.Instance = myWeapons; myWeapons.NotifyHUD(); }
        RaycastWeapon.TracerSpawned += OnLocalTracer;
        RaycastWeapon.DecalSpawned  += OnLocalDecal;
        GrenadeThrow.Thrown         += OnLocalGrenade;
        Grenade.Exploded            += OnLocalExplosion;
    }

    public override void OnStopLocalPlayer() => Unsubscribe();

    void OnDestroy() => Unsubscribe();

    // ?? Other player's crosshair ???????????????????????????????????????????
    // Each player sends the spot they are aiming at a few times a second. On the other
    // machine that spot is drawn as a black crosshair, so you can see where they aim.

    const float AimSendInterval = 0.05f;
    const float AimStaleSeconds = 1f;

    private float _nextAimSend;
    private Vector3 _remoteAimPoint;
    private float _remoteAimTime = -999f;
    private GameObject _remoteReticle;
    private RectTransform _remoteReticleRect;
    private Vector2 _remoteReticleScreen;
    private bool _remoteReticlePlaced;

    void Update()
    {
        if (isLocalPlayer)
        {
            // Whichever player copy woke up last claims WeaponManager.Instance. On the host that
            // is the joined player's copy, so keep pointing it back at my own.
            if (_myWeapons == null) _myWeapons = GetComponentInChildren<WeaponManager>(true);
            if (_myWeapons != null && WeaponManager.Instance != _myWeapons)
            {
                WeaponManager.Instance = _myWeapons;
                _myWeapons.NotifyHUD();
            }
            SendAim();
        }
        else if (isClient) DrawRemoteAim();
    }

    private WeaponManager _myWeapons;

    void SendAim()
    {
        if (!NetworkClient.ready || Time.unscaledTime < _nextAimSend) return;
        _nextAimSend = Time.unscaledTime + AimSendInterval;

        Camera cam = Camera.main;
        if (cam == null) return;
        Vector3 screen = PlayerInput.Instance != null ? PlayerInput.Instance.AimPosition : Input.mousePosition;

        // Shots use each weapon's aim offset, so the crosshair the other player sees must too,
        // or it sits away from where the bullets actually land
        var weapon = _myWeapons != null ? _myWeapons.currentWeapon : null;
        if (weapon != null && weapon.data != null)
        {
            screen.x += weapon.data.multiAimOffsetX * Screen.width;
            screen.y += weapon.data.multiAimOffsetY * Screen.height;
        }

        Ray ray = cam.ScreenPointToRay(screen);
        Vector3 point = Physics.Raycast(ray, out RaycastHit hit, 500f) ? hit.point : ray.GetPoint(100f);
        CmdAim(point);
    }

    [Command(channel = Channels.Unreliable)]
    void CmdAim(Vector3 point) => RpcAim(point);

    [ClientRpc(channel = Channels.Unreliable, includeOwner = false)]
    void RpcAim(Vector3 point)
    {
        _remoteAimPoint = point;
        _remoteAimTime = Time.unscaledTime;
    }

    void DrawRemoteAim()
    {
        Camera cam = Camera.main;
        bool show = cam != null && Time.unscaledTime - _remoteAimTime < AimStaleSeconds;
        Vector3 screen = show ? cam.WorldToScreenPoint(_remoteAimPoint) : Vector3.zero;
        if (show && screen.z <= 0f) show = false; // behind my camera

        if (!show)
        {
            if (_remoteReticle != null && _remoteReticle.activeSelf) _remoteReticle.SetActive(false);
            _remoteReticlePlaced = false;
            return;
        }

        if (_remoteReticle == null) BuildRemoteReticle();
        if (!_remoteReticle.activeSelf) _remoteReticle.SetActive(true);

        // Glide between updates so it doesn't hop
        Vector2 target = screen;
        _remoteReticleScreen = _remoteReticlePlaced
            ? Vector2.Lerp(_remoteReticleScreen, target, 1f - Mathf.Exp(-25f * Time.unscaledDeltaTime))
            : target;
        _remoteReticlePlaced = true;
        _remoteReticleRect.position = _remoteReticleScreen;
        _remoteReticleRect.localScale = Vector3.one * Mathf.Max(0.5f, Screen.height / 1080f);
    }

    void BuildRemoteReticle()
    {
        _remoteReticle = new GameObject("OtherPlayerReticle");
        var canvas = _remoteReticle.AddComponent<Canvas>();
        canvas.renderMode = RenderMode.ScreenSpaceOverlay;
        canvas.sortingOrder = 50;

        var holder = new GameObject("Crosshair");
        holder.transform.SetParent(_remoteReticle.transform, false);
        _remoteReticleRect = holder.AddComponent<RectTransform>();
        _remoteReticleRect.sizeDelta = Vector2.zero;

        // Same shape as the player's own crosshair, in black
        const float len = 10f, thick = 2f, gap = 5f;
        AddBar(holder, new Vector2(0f,  gap + len * 0.5f), new Vector2(thick, len));
        AddBar(holder, new Vector2(0f, -(gap + len * 0.5f)), new Vector2(thick, len));
        AddBar(holder, new Vector2(-(gap + len * 0.5f), 0f), new Vector2(len, thick));
        AddBar(holder, new Vector2( gap + len * 0.5f, 0f), new Vector2(len, thick));
        AddBar(holder, Vector2.zero, new Vector2(thick, thick));
    }

    static void AddBar(GameObject parent, Vector2 pos, Vector2 size)
    {
        var go = new GameObject("Bar");
        go.transform.SetParent(parent.transform, false);
        var rt = go.AddComponent<RectTransform>();
        rt.anchoredPosition = pos;
        rt.sizeDelta = size;
        var img = go.AddComponent<UnityEngine.UI.Image>();
        img.color = Color.black;
        img.raycastTarget = false;
    }

    void Unsubscribe()
    {
        if (_remoteReticle != null) Destroy(_remoteReticle);
        RaycastWeapon.TracerSpawned -= OnLocalTracer;
        RaycastWeapon.DecalSpawned  -= OnLocalDecal;
        GrenadeThrow.Thrown         -= OnLocalGrenade;
        Grenade.Exploded            -= OnLocalExplosion;
    }

    // ?? Grenades ???????????????????????????????????????????????????????????
    // My grenade is the real one and does the damage. The other player gets a
    // look-only copy thrown the same way, and is told when and where mine went off.

    void OnLocalGrenade(int id, Vector3 pos, Quaternion rot, Vector3 velocity, Vector3 spin)
    {
        if (isLocalPlayer && NetworkClient.ready) CmdGrenade(id, pos, rot, velocity, spin);
    }

    [Command]
    void CmdGrenade(int id, Vector3 pos, Quaternion rot, Vector3 velocity, Vector3 spin)
    {
        RpcGrenade(id, pos, rot, velocity, spin);
    }

    [ClientRpc(includeOwner = false)]
    void RpcGrenade(int id, Vector3 pos, Quaternion rot, Vector3 velocity, Vector3 spin)
    {
        var thrower = GetComponentInChildren<GrenadeThrow>(true);
        if (thrower != null) thrower.SpawnRemoteGrenade(netId, id, pos, rot, velocity, spin);
    }

    void OnLocalExplosion(int id, Vector3 pos, float radiusScale)
    {
        if (isLocalPlayer && NetworkClient.ready) CmdExplosion(id, pos, radiusScale);
    }

    [Command]
    void CmdExplosion(int id, Vector3 pos, float radiusScale)
    {
        RpcExplosion(id, pos, radiusScale);
    }

    [ClientRpc(includeOwner = false)]
    void RpcExplosion(int id, Vector3 pos, float radiusScale)
    {
        var thrower = GetComponentInChildren<GrenadeThrow>(true);
        if (thrower != null) thrower.RemoteGrenadeExploded(netId, id, pos, radiusScale);
    }

    // ?? Tracers ????????????????????????????????????????????????????????????
    // My shot ? host ? the other player's screen. Visual only, so it uses the
    // unreliable channel: a lost tracer doesn't matter and never delays gameplay.

    void OnLocalTracer(Vector3 start, Vector3 end)
    {
        if (isLocalPlayer && NetworkClient.ready) CmdTracer(start, end);
    }

    [Command(channel = Channels.Unreliable)]
    void CmdTracer(Vector3 start, Vector3 end)
    {
        RpcTracer(start, end);
    }

    [ClientRpc(channel = Channels.Unreliable, includeOwner = false)]
    void RpcTracer(Vector3 start, Vector3 end)
    {
        var weapon = GetComponentInChildren<RaycastWeapon>(true);
        if (weapon != null) weapon.SpawnRemoteTracer(start, end);
    }

    // ?? Bullet holes ???????????????????????????????????????????????????????

    void OnLocalDecal(Vector3 pos, Quaternion rot)
    {
        if (isLocalPlayer && NetworkClient.ready) CmdDecal(pos, rot);
    }

    [Command(channel = Channels.Unreliable)]
    void CmdDecal(Vector3 pos, Quaternion rot)
    {
        RpcDecal(pos, rot);
    }

    [ClientRpc(channel = Channels.Unreliable, includeOwner = false)]
    void RpcDecal(Vector3 pos, Quaternion rot)
    {
        var weapon = GetComponentInChildren<RaycastWeapon>(true);
        if (weapon != null) weapon.SpawnRemoteDecal(pos, rot);
    }

    void Apply(bool local)
    {
        var cameras = localOnlyCameras != null && localOnlyCameras.Length > 0
            ? localOnlyCameras : GetComponentsInChildren<Camera>(true);
        foreach (var cam in cameras)
        {
            if (cam == null) continue;
            cam.gameObject.SetActive(true);
            cam.enabled = local;
            // Camera.main must only ever find the local player's camera
            cam.gameObject.tag = local ? "MainCamera" : "Untagged";
        }

        var listeners = localOnlyListeners != null && localOnlyListeners.Length > 0
            ? localOnlyListeners : GetComponentsInChildren<AudioListener>(true);
        foreach (var l in listeners)
            if (l != null) l.enabled = local;

        if (localOnlyComponents != null && localOnlyComponents.Length > 0)
        {
            foreach (var c in localOnlyComponents)
                if (c != null) c.enabled = local;
        }
        else
        {
            // Input-driven scripts: a remote player's copy must not react to this machine's mouse
            SetEnabled<RaycastWeapon>(local);
            SetEnabled<WeaponManager>(local);
            SetEnabled<GrenadeThrow>(local);
            SetEnabled<SniperZoom>(local);
            SetEnabled<BreathUI>(local);
        }
    }

    void SetEnabled<T>(bool on) where T : MonoBehaviour
    {
        foreach (var c in GetComponentsInChildren<T>(true))
            c.enabled = on;
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiEscapeMenu",
        path: "Scripts\\Multi\\MultiEscapeMenu.cs",
        name: "MultiEscapeMenu.cs",
        description: `Multiplayer pause/escape overlay. Extends PauseMenu to broadcast pause state to both players — a shared _openMenus dictionary ensures the game only unpauses when neither player has the menu open.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;
using UnityEngine.UI;

/// <summary>
/// Handles Escape in co-op game scenes.
/// Shows a small "Quit to Lobby?" overlay ? host disconnects everyone, client disconnects self.
/// Add this GameObject to Game/Game2/Game3 co-op scenes alongside MultiGameManager.
/// </summary>
public class MultiEscapeMenu : MonoBehaviour
{
    private Canvas     _canvas;
    private GameObject _panel;
    private Font       _font;
    private bool       _open = false;

    void Start()
    {
        _font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        BuildPanel();
    }

    void Update()
    {
        if (!GameManager.isTwoPlayer) return;
        // The HUD pause menu already handles Escape in co-op (shared pause, options, restart,
        // leave match). This older box is only a fallback for a scene with no HUD.
        if (PauseMenu.Exists) return;
        // With the skill menu open, Escape only closes that menu
        if (Input.GetKeyDown(KeyCode.Escape) && (_open || !SkillTreeUI.OwnsEscape))
            SetOpen(!_open);
    }

    void BuildPanel()
    {
        // Find or create canvas
        _canvas = FindFirstObjectByType<Canvas>();
        if (_canvas == null)
        {
            var cGO = new GameObject("EscCanvas");
            _canvas = cGO.AddComponent<Canvas>();
            _canvas.renderMode = RenderMode.ScreenSpaceOverlay;
            _canvas.sortingOrder = 100;
            cGO.AddComponent<UnityEngine.UI.GraphicRaycaster>();
        }

        _panel = new GameObject("MultiEscPanel");
        _panel.transform.SetParent(_canvas.transform, false);
        _panel.AddComponent<Image>().color = new Color(0, 0, 0, 0.75f);
        var rt = _panel.GetComponent<RectTransform>();
        rt.anchorMin = new Vector2(0.5f, 0.5f); rt.anchorMax = new Vector2(0.5f, 0.5f);
        rt.pivot     = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(420f, 400f);
        rt.anchoredPosition = Vector2.zero;

        // Title
        AddLabel(_panel, "CO-OP PAUSED", 28, FontStyle.Bold, Color.white,
            new Vector2(0, 155), new Vector2(380, 50));

        // Player's own aim adjustment (same setting as the solo pause menu, saved on this machine)
        AddLabel(_panel, "AIM ADJUST", 20, FontStyle.Bold, new Color(1f, 0.85f, 0.3f),
            new Vector2(0, 108), new Vector2(380, 30));
        _aimXLabel = AddLabel(_panel, "", 18, FontStyle.Normal, Color.white,
            new Vector2(0, 76), new Vector2(380, 26));
        AddSlider(_panel, new Vector2(0, 52), 340f, AimCalibration.X, v => { SetAim(v, AimCalibration.Y); });
        _aimYLabel = AddLabel(_panel, "", 18, FontStyle.Normal, Color.white,
            new Vector2(0, 18), new Vector2(380, 26));
        AddSlider(_panel, new Vector2(0, -6), 340f, AimCalibration.Y, v => { SetAim(AimCalibration.X, v); });
        UpdateAimLabels();

        // Quit button
        AddButton(_panel, "QUIT TO LOBBY", new Color(0.7f, 0.2f, 0.1f),
            new Vector2(0, -75), new Vector2(360, 54), OnQuit);

        // Resume button
        AddButton(_panel, "RESUME", new Color(0.1f, 0.4f, 0.1f),
            new Vector2(0, -142), new Vector2(360, 54), () => SetOpen(false));

        _panel.SetActive(false);
    }

    private Text _aimXLabel, _aimYLabel;

    void SetAim(float x, float y)
    {
        AimCalibration.Set(x, y);
        UpdateAimLabels();
    }

    void UpdateAimLabels()
    {
        // Percent of the screen, one decimal, 0.0 = no adjustment
        _aimXLabel.text = "Left / Right: " + (AimCalibration.X * 100f).ToString("+0.0;-0.0;0.0");
        _aimYLabel.text = "Up / Down: "    + (AimCalibration.Y * 100f).ToString("+0.0;-0.0;0.0");
    }

    void AddSlider(GameObject parent, Vector2 pos, float width, float value, UnityEngine.Events.UnityAction<float>
       onChange)
    {
        var go = new GameObject("AimSlider");
        go.transform.SetParent(parent.transform, false);
        var r = go.AddComponent<RectTransform>();
        r.anchorMin = r.anchorMax = r.pivot = new Vector2(0.5f, 0.5f);
        r.anchoredPosition = pos; r.sizeDelta = new Vector2(width, 22f);

        var bg = new GameObject("Bg"); bg.transform.SetParent(go.transform, false);
        bg.AddComponent<Image>().color = new Color(0.25f, 0.25f, 0.25f, 1f);
        var bgr = bg.GetComponent<RectTransform>();
        bgr.anchorMin = new Vector2(0f, 0.3f); bgr.anchorMax = new Vector2(1f, 0.7f);
        bgr.offsetMin = bgr.offsetMax = Vector2.zero;

        var fillArea = new GameObject("FillArea"); fillArea.transform.SetParent(go.transform, false);
        var far = fillArea.AddComponent<RectTransform>();
        far.anchorMin = new Vector2(0f, 0.3f); far.anchorMax = new Vector2(1f, 0.7f);
        far.offsetMin = new Vector2(10f, 0f); far.offsetMax = new Vector2(-10f, 0f);
        var fill = new GameObject("Fill"); fill.transform.SetParent(fillArea.transform, false);
        fill.AddComponent<Image>().color = new Color(0.3f, 0.7f, 0.3f, 1f);
        var fr = fill.GetComponent<RectTransform>();
        fr.anchorMin = new Vector2(0f, 0f); fr.anchorMax = new Vector2(0f, 1f);
        fr.sizeDelta = new Vector2(10f, 0f);

        var handleArea = new GameObject("HandleArea"); handleArea.transform.SetParent(go.transform, false);
        var har = handleArea.AddComponent<RectTransform>();
        har.anchorMin = Vector2.zero; har.anchorMax = Vector2.one;
        har.offsetMin = new Vector2(10f, 0f); har.offsetMax = new Vector2(-10f, 0f);
        var handle = new GameObject("Handle"); handle.transform.SetParent(handleArea.transform, false);
        var hImg = handle.AddComponent<Image>(); hImg.color = Color.white;
        var hr = handle.GetComponent<RectTransform>();
        hr.anchorMin = new Vector2(0f, 0f); hr.anchorMax = new Vector2(0f, 1f);
        hr.sizeDelta = new Vector2(20f, 0f);

        var s = go.AddComponent<Slider>();
        s.fillRect = fr; s.handleRect = hr; s.targetGraphic = hImg;
        s.direction = Slider.Direction.LeftToRight;
        s.minValue = -AimCalibration.Limit; s.maxValue = AimCalibration.Limit;
        s.SetValueWithoutNotify(value);
        s.onValueChanged.AddListener(onChange);
    }

    void SetOpen(bool open)
    {
        _open = open;
        if (_panel != null) _panel.SetActive(open);
        Time.timeScale = open ? 0f : 1f;
    }

    void OnQuit()
    {
        Time.timeScale = 1f;
        if (NetworkServer.active)
            MultiGameManager.Instance?.QuitToLobby();   // host kicks everyone
        else
        {
            NetworkManager.singleton?.StopClient();
            UnityEngine.SceneManagement.SceneManager.LoadScene("MapMulti");
        }
    }

    Text AddLabel(GameObject parent, string text, int size, FontStyle style, Color color,
        Vector2 pos, Vector2 sizeDelta)
    {
        var go  = new GameObject("L"); go.transform.SetParent(parent.transform, false);
        var txt = go.AddComponent<Text>();
        txt.font = _font; txt.text = text; txt.fontSize = size;
        txt.fontStyle = style; txt.color = color;
        txt.alignment = TextAnchor.MiddleCenter;
        var r = go.GetComponent<RectTransform>();
        r.anchorMin = new Vector2(0.5f,0.5f); r.anchorMax = new Vector2(0.5f,0.5f);
        r.pivot = new Vector2(0.5f,0.5f);
        r.anchoredPosition = pos; r.sizeDelta = sizeDelta;
        return txt;
    }

    void AddButton(GameObject parent, string label, Color col,
        Vector2 pos, Vector2 sizeDelta, UnityEngine.Events.UnityAction action)
    {
        var go  = new GameObject(label); go.transform.SetParent(parent.transform, false);
        var img = go.AddComponent<Image>(); img.color = col;
        var btn = go.AddComponent<Button>(); btn.targetGraphic = img;
        btn.onClick.AddListener(action);
        var r = go.GetComponent<RectTransform>();
        r.anchorMin = new Vector2(0.5f,0.5f); r.anchorMax = new Vector2(0.5f,0.5f);
        r.pivot = new Vector2(0.5f,0.5f);
        r.anchoredPosition = pos; r.sizeDelta = sizeDelta;
        AddLabel(go, label, 22, FontStyle.Bold, Color.white, Vector2.zero, sizeDelta);
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiHUD",
        path: "Scripts\\Multi\\MultiHUD.cs",
        name: "MultiHUD.cs",
        description: `Thin NetworkBehaviour wrapper around HUDManager for the multiplayer scene. Listens for SyncVar changes from MultiGameManager to refresh co-op score/wave labels on both clients.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;
using UnityEngine.UIElements;

/// <summary>
/// Minimal HUD for co-op ? shows shared score and wave number.
/// Attach to the HUD UIDocument in co-op scenes alongside the normal HUDManager.
/// HUDManager still handles ammo, grenade count, and health bar for the local player.
/// </summary>
public class MultiHUD : MonoBehaviour
{
    public static MultiHUD Instance { get; private set; }

    private Label _scoreLabel;
    private Label _waveLabel;
    private Label _p2StatusLabel;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(this); return; }
        Instance = this;
    }

    void Start()
    {
        var doc = GetComponent<UnityEngine.UIElements.UIDocument>();
        if (doc == null) return;

        var root = doc.rootVisualElement;
        _scoreLabel    = root.Q<Label>("multi-score");
        _waveLabel     = root.Q<Label>("multi-wave");
        _p2StatusLabel = root.Q<Label>("multi-p2-status");

        // Show P2 connection state
        UpdateP2Status(NetworkClient.isConnected && NetworkServer.active == false);
    }

    public void UpdateScore(int score)
    {
        if (_scoreLabel != null)
            _scoreLabel.text = "SCORE  " + score.ToString("N0");
    }

    public void UpdateWave(int wave, int total)
    {
        if (_waveLabel != null)
            _waveLabel.text = "WAVE  " + wave + " / " + total;
    }

    public void UpdateP2Status(bool isClient)
    {
        if (_p2StatusLabel == null) return;
        _p2StatusLabel.text = isClient ? "CO-OP" : "HOST";
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiHitCounterUI",
        path: "Scripts\\Multi\\MultiHitCounterUI.cs",
        name: "MultiHitCounterUI.cs",
        description: `Multiplayer version of HitCounterUI. Binds to the networked player's hit-counter SyncVar so each player sees their own streak independently.`,
        code: `#if MULTI_BUILD
using TMPro;
using UnityEngine;

public class MultiHitCounterUI : MonoBehaviour
{
    public static MultiHitCounterUI Instance;

    public TMP_Text counterText;
    public TMP_Text accuracyText;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    void Update()
    {
        if (MultiGameManager.Instance == null) return;
        counterText.text  = MultiGameManager.Instance.zombiesKilled.ToString();
        accuracyText.text =
            "Hits: " + MultiGameManager.Instance.targetsHit +
            " / Shots: " + MultiGameManager.Instance.shotsFired +
            " (" + MultiGameManager.Instance.Accuracy.ToString("F1") + "%)";
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiLeaderboard",
        path: "Scripts\\Multi\\MultiLeaderboard.cs",
        name: "MultiLeaderboard.cs",
        description: `Builds and displays the end-of-run co-op score screen in multiplayer, pulling data from MultiGameManager SyncVars and queuing the Steam co-op leaderboard upload.`,
        code: `#if MULTI_BUILD
using Steamworks;
using UnityEngine;
using System.Collections;

/// <summary>
/// Uploads co-op scores to Steam leaderboards at end of game.
/// One leaderboard per zone:
///   "CoopScore_Alpha"   ? GameMulti
///   "CoopScore_Bravo"   ? Game2Multi
///   "CoopScore_Charlie" ? Game3Multi
/// Create these leaderboards in Steamworks dashboard:
///   App ? Stats & Achievements ? Leaderboards ? Create New
///   Sort: Descending, Display: Numeric
/// </summary>
public class MultiLeaderboard : MonoBehaviour
{
    public static MultiLeaderboard Instance { get; private set; }

    // Map scene name ? leaderboard name
    private static readonly System.Collections.Generic.Dictionary<string, string> _boardNames
        = new System.Collections.Generic.Dictionary<string, string>
    {
        { "GameMulti",  "CoopScore_Alpha"   },
        { "Game2Multi", "CoopScore_Bravo"   },
        { "Game3Multi", "CoopScore_Charlie" },
    };

    private SteamLeaderboard_t _leaderboard;
    private bool _leaderboardReady = false;

    private CallResult<LeaderboardFindResult_t> _findResult;
    private CallResult<LeaderboardScoreUploaded_t> _uploadResult;

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    void Start()
    {
        if (!SteamManager.Initialized) return;

        // The co-op game manager's Level Index says which zone this is; the scene name is the fallback
        string boardName;
        var mgm = MultiGameManager.Instance;
        int coopBoards = SteamLeaderboards.BoardNames.Length - SteamLeaderboards.SoloBoards;
        if (mgm != null && mgm.levelIndex >= 0 && mgm.levelIndex < coopBoards)
            boardName = SteamLeaderboards.BoardNames[SteamLeaderboards.SoloBoards + mgm.levelIndex];
        else
        {
            string scene = UnityEngine.SceneManagement.SceneManager.GetActiveScene().name;
            if (!_boardNames.TryGetValue(scene, out boardName)) return;
        }

        _findResult  = CallResult<LeaderboardFindResult_t>.Create(OnLeaderboardFound);
        _uploadResult = CallResult<LeaderboardScoreUploaded_t>.Create(OnScoreUploaded);

        // FindOrCreateLeaderboard creates it if it doesn't exist yet
        var handle = SteamUserStats.FindOrCreateLeaderboard(
            boardName,
            ELeaderboardSortMethod.k_ELeaderboardSortMethodDescending,
            ELeaderboardDisplayType.k_ELeaderboardDisplayTypeNumeric);
        _findResult.Set(handle);

        Debug.Log("[MultiLeaderboard] Looking up leaderboard: " + boardName);
    }

    private void OnLeaderboardFound(LeaderboardFindResult_t result, bool ioFailure)
    {
        if (ioFailure || result.m_bLeaderboardFound == 0)
        {
            Debug.LogWarning("[MultiLeaderboard] Leaderboard not found.");
            return;
        }
        _leaderboard = result.m_hSteamLeaderboard;
        _leaderboardReady = true;
        Debug.Log("[MultiLeaderboard] Leaderboard ready.");

        // A score that arrived before the board was found
        if (_pendingScore > 0)
        {
            int score = _pendingScore;
            _pendingScore = -1;
            SubmitScore(score);
        }
    }

    private int _pendingScore = -1;

    /// <summary>Makes sure the co-op zone has a leaderboard uploader, whether or not one was put in the scene.</s
      ummary>
    public static void EnsureExists()
    {
        if (Instance != null) return;
        new GameObject("MultiLeaderboard").AddComponent<MultiLeaderboard>();
    }

    /// <summary>
    /// Call this when the game ends. Host calls it; both players upload their own score.
    /// </summary>
    public void SubmitScore(int score)
    {
        if (!SteamManager.Initialized) return;
        if (!_leaderboardReady)
        {
            // Sent as soon as Steam has found the board
            _pendingScore = Mathf.Max(_pendingScore, score);
            Debug.LogWarning("[MultiLeaderboard] Leaderboard not ready yet, score " + score + " will be sent when 
      it is.");
            return;
        }

        // The other player's Steam id rides along with the score (as two ints), so the
        // leaderboard can show both names on the row
        int[] details = null;
        // A partner who left before the end is not credited: the row shows the host alone
        bool partnerStillHere = Mirror.NetworkServer.active && Mirror.NetworkServer.connections.Count >= 2;
        ulong partner = partnerStillHere ? PartnerId() : 0;
        if (partner != 0)
            details = new[] { unchecked((int)(partner & 0xFFFFFFFF)), unchecked((int)(partner >> 32)) };

        var handle = SteamUserStats.UploadLeaderboardScore(
            _leaderboard,
            ELeaderboardUploadScoreMethod.k_ELeaderboardUploadScoreMethodKeepBest,
            score,
            details, details != null ? details.Length : 0);
        _uploadResult.Set(handle);
        Debug.Log("[MultiLeaderboard] Submitting score: " + score);
    }

    // The other member of the Steam lobby, or 0 if playing alone
    static ulong PartnerId()
    {
        var net = ShooterNetworkManager.singleton;
        if (net == null || !net.CurrentLobby.IsValid()) return 0;
        CSteamID me = SteamUser.GetSteamID();
        int count = SteamMatchmaking.GetNumLobbyMembers(net.CurrentLobby);
        for (int i = 0; i < count; i++)
        {
            CSteamID member = SteamMatchmaking.GetLobbyMemberByIndex(net.CurrentLobby, i);
            if (member != me) return member.m_SteamID;
        }
        return 0;
    }

    private void OnScoreUploaded(LeaderboardScoreUploaded_t result, bool ioFailure)
    {
        if (ioFailure || result.m_bSuccess == 0)
        {
            Debug.LogWarning("[MultiLeaderboard] Score upload failed.");
            return;
        }
        Debug.Log("[MultiLeaderboard] Score uploaded. New rank: " + result.m_nGlobalRankNew);
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__MultiRaycastWeapon",
        path: "Scripts\\Multi\\MultiRaycastWeapon.cs",
        name: "MultiRaycastWeapon.cs",
        description: `Lightweight NetworkBehaviour companion to RaycastWeapon. Relays the owner's fire events to other clients via Commands/RPCs so they hear gunshots and see tracers/decals in the right positions.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;

/// <summary>
/// Thin networked weapon layer for co-op.
/// Each player runs this locally; hits are sent to the host via Cmd.
/// Reuses WeaponManager / RaycastWeapon data already in the scene ?
/// add this alongside (not instead of) the existing weapon rig.
/// </summary>
public class MultiRaycastWeapon : NetworkBehaviour
{
    // Assign the existing RaycastWeapon in the Inspector
    public RaycastWeapon localWeapon;

#if UNITY_EDITOR
    protected override void OnValidate() { }
#endif

    void Awake()
    {
        if (localWeapon == null)
            localWeapon = GetComponentInChildren<RaycastWeapon>();
    }

    void Update()
    {
        // Only the local player shoots
        if (!isLocalPlayer) return;
        // Input is handled by the existing PlayerInput / RaycastWeapon.
        // This script intercepts the hit result and routes it to the server.
    }

    /// <summary>
    /// Called by MultiPlayerShooter when a raycast hits a zombie.
    /// </summary>
    public void ReportHit(MultiZombieHealth target, int damage, bool isHeadshot, Vector3 shotDir)
    {
        if (!isLocalPlayer) return;
        CmdDealDamage(target, damage, isHeadshot, shotDir);
    }

    [Command]
    void CmdDealDamage(MultiZombieHealth target, int damage, bool isHeadshot, Vector3 shotDir)
    {
        if (target == null || target.isDead) return;
        // ServerTakeDamage registers the kill itself when the zombie dies
        target.ServerTakeDamage(damage);

        // Knockback (slugs): co-op zombies are moved by MultiZombieWalker on the host
        var walker = target.GetComponent<MultiZombieWalker>();
        if (walker != null) walker.Knockback(shotDir.normalized * 18f);
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__SteamLobbyBridge",
        path: "Scripts\\Multi\\SteamLobbyBridge.cs",
        name: "SteamLobbyBridge.cs",
        description: `Thin bridge between FizzySteamworks lobby callbacks and the game's multiplayer flow. Surfaces OnLobbyCreated and OnLobbyEntered events to MapMultiController and ShooterNetworkManager.`,
        code: `#if MULTI_BUILD
using System.Collections;
using Mirror;
using Steamworks;
using UnityEngine;
using UnityEngine.SceneManagement;

/// <summary>
/// Catches "friend accepted your invite" from Steam and joins that lobby.
/// ShooterNetworkManager then reads the host's Steam ID from the lobby and connects.
/// Creates itself at startup and survives scene loads ? nothing to add to any scene.
/// </summary>
public class SteamLobbyBridge : MonoBehaviour
{
    const string LobbyScene = "MapMulti";

    static SteamLobbyBridge instance;

    private Callback<GameLobbyJoinRequested_t> joinRequested;
    private bool joining;

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
    static void Create()
    {
        if (instance != null) return;
        var go = new GameObject("SteamLobbyBridge");
        DontDestroyOnLoad(go);
        instance = go.AddComponent<SteamLobbyBridge>();
    }

    void Update()
    {
        // Steam may not be ready on the first frame, so hook up as soon as it is
        if (joinRequested != null || !SteamManager.Initialized) return;

        joinRequested = Callback<GameLobbyJoinRequested_t>.Create(cb => Join(cb.m_steamIDLobby));
        CheckLaunchArguments();
    }

    // Accepting an invite while the game is closed starts it with "+connect_lobby <id>"
    void CheckLaunchArguments()
    {
        string[] args = System.Environment.GetCommandLineArgs();
        for (int i = 0; i < args.Length - 1; i++)
        {
            if (args[i] != "+connect_lobby") continue;
            if (ulong.TryParse(args[i + 1], out ulong id) && id != 0)
                Join(new CSteamID(id));
            return;
        }
    }

    void Join(CSteamID lobby)
    {
        if (joining) return;
        if (NetworkServer.active || NetworkClient.isConnected) return; // already in a session
        StartCoroutine(JoinRoutine(lobby));
    }

    IEnumerator JoinRoutine(CSteamID lobby)
    {
        joining = true;

        // The network manager lives in the lobby scene, so go there first
        if (SceneManager.GetActiveScene().name != LobbyScene)
        {
            Time.timeScale = 1f;
            SceneManager.LoadScene(LobbyScene);
        }

        float timeout = 10f;
        while (ShooterNetworkManager.singleton == null && timeout > 0f)
        {
            timeout -= Time.unscaledDeltaTime;
            yield return null;
        }
        yield return null; // let the manager's Start() register its lobby callbacks

        if (ShooterNetworkManager.singleton != null)
            SteamMatchmaking.JoinLobby(lobby);
        else
            Debug.LogError("[SteamLobbyBridge] No ShooterNetworkManager found in " + LobbyScene + ".");

        joining = false;
    }
}
#endif`,
      },
      {
        id: "Scripts__Multi__ZombieHealthProxy",
        path: "Scripts\\Multi\\ZombieHealthProxy.cs",
        name: "ZombieHealthProxy.cs",
        description: `Client-side proxy that the remote client uses to route damage calls for a zombie it 'owns' locally back to the server via Commands, since NetworkBehaviour authority is on the host.`,
        code: `#if MULTI_BUILD
using UnityEngine;

/// <summary>
/// Replaces ZombieHealth on networked zombies.
/// RaycastWeapon calls TakeDamage() as normal ? this proxy routes it to
/// MultiZombieHealth.CmdDealDamage() so the host applies damage authoritatively.
/// In solo mode it falls back to normal ZombieHealth behaviour.
/// </summary>
public class ZombieHealthProxy : ZombieHealth
{
    private MultiZombieHealth _mzh;

    protected override void Awake()
    {
        base.Awake();
        _mzh = GetComponent<MultiZombieHealth>();
    }

    public new void TakeDamage(int amount)
    {
        // If a network game is running, always go through MultiZombieHealth
        if (_mzh != null && (GameManager.isTwoPlayer || Mirror.NetworkServer.active || Mirror.NetworkClient.active
      ))
        {
            _mzh.CmdDealDamage(amount, lastHitWasHeadshot);
            return;
        }
        // Solo fallback
        base.TakeDamage(amount);
    }
}
#endif`,
      },
    ],
  },
  {
    name: "Special Effects",
    scripts: [
      {
        id: "Scripts__BurnEffect",
        path: "Scripts\\BurnEffect.cs",
        name: "BurnEffect.cs",
        description: `Builds an entire fire effect entirely in code at runtime (no prefab): creates a particle system with a soft circular texture and attaches a flickering PointLight. The static Ignite(Transform) factory is called by ZombieHealth; Extinguish() stops emission.`,
        code: `using UnityEngine;

// Flames on a burning zombie. Built in code, so it needs no prefab, material or texture.
// Parented to the zombie, so it follows it and is cleaned up with it.
public class BurnEffect : MonoBehaviour
{
    static Material sharedMaterial;

    private ParticleSystem flames;
    private Light glow;
    private bool extinguished;

    public static BurnEffect Ignite(Transform zombie)
    {
        Material mat = GetMaterial();
        if (mat == null || zombie == null) return null;

        var go = new GameObject("BurnEffect");
        go.transform.SetParent(zombie, false);
        go.transform.localPosition = Vector3.up * 0.2f;
        // Particles launch along local Z, so point Z up
        go.transform.localRotation = Quaternion.Euler(-90f, 0f, 0f);

        var fx = go.AddComponent<BurnEffect>();

        var ps = go.AddComponent<ParticleSystem>();
        var main = ps.main;
        main.loop = true;
        main.startLifetime = new ParticleSystem.MinMaxCurve(0.5f, 1f);
        main.startSpeed    = new ParticleSystem.MinMaxCurve(1.6f, 3.6f);
        main.startSize     = new ParticleSystem.MinMaxCurve(1.2f, 2.4f);
        main.startColor    = Color.white;
        main.simulationSpace = ParticleSystemSimulationSpace.World;
        main.maxParticles = 150;

        var emission = ps.emission;
        emission.rateOverTime = 70f;

        // A box roughly the size of a body, standing upright (Z is up after the rotation)
        var shape = ps.shape;
        shape.shapeType = ParticleSystemShapeType.Box;
        shape.scale = new Vector3(0.7f, 0.5f, 1.6f);
        shape.position = new Vector3(0f, 0f, 0.75f);

        var colour = ps.colorOverLifetime;
        colour.enabled = true;
        var gradient = new Gradient();
        gradient.SetKeys(
            new[]
            {
                new GradientColorKey(new Color(1f, 0.95f, 0.5f), 0f),
                new GradientColorKey(new Color(1f, 0.5f, 0.1f), 0.4f),
                new GradientColorKey(new Color(0.6f, 0.1f, 0.05f), 1f)
            },
            new[]
            {
                new GradientAlphaKey(0f, 0f),
                new GradientAlphaKey(0.9f, 0.15f),
                new GradientAlphaKey(0f, 1f)
            });
        colour.color = gradient;

        var size = ps.sizeOverLifetime;
        size.enabled = true;
        size.size = new ParticleSystem.MinMaxCurve(1f, AnimationCurve.Linear(0f, 1f, 1f, 0.3f));

        var renderer = go.GetComponent<ParticleSystemRenderer>();
        renderer.sharedMaterial = mat;
        renderer.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
        renderer.receiveShadows = false;

        fx.flames = ps;

        var lightGO = new GameObject("BurnLight");
        lightGO.transform.SetParent(go.transform, false);
        lightGO.transform.localPosition = new Vector3(0f, 0f, 1f);
        fx.glow = lightGO.AddComponent<Light>();
        fx.glow.type = LightType.Point;
        fx.glow.color = new Color(1f, 0.55f, 0.15f);
        fx.glow.range = 4f;
        fx.glow.shadows = LightShadows.None;

        ps.Play();
        return fx;
    }

    // Stops new flames, lets the existing ones die out, then removes itself
    public void Extinguish()
    {
        if (extinguished) return;
        extinguished = true;
        if (flames != null) flames.Stop(true, ParticleSystemStopBehavior.StopEmitting);
        if (glow != null) glow.enabled = false;
        Destroy(gameObject, 1f);
    }

    void Update()
    {
        if (glow != null && glow.enabled)
            glow.intensity = 1.6f + Mathf.PerlinNoise(Time.time * 12f, 0f) * 1.2f;
    }

    static Material GetMaterial()
    {
        if (sharedMaterial != null) return sharedMaterial;
        Shader shader = Shader.Find("Sprites/Default");
        if (shader == null) return null;

        // Soft round blob so the flames aren't hard squares
        const int size = 32;
        var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
        tex.wrapMode = TextureWrapMode.Clamp;
        float half = (size - 1) * 0.5f;
        for (int y = 0; y < size; y++)
            for (int x = 0; x < size; x++)
            {
                float d = Mathf.Sqrt((x - half) * (x - half) + (y - half) * (y - half)) / half;
                float a = Mathf.Clamp01(1f - d);
                tex.SetPixel(x, y, new Color(1f, 1f, 1f, a * a));
            }
        tex.Apply();

        sharedMaterial = new Material(shader) { mainTexture = tex };
        return sharedMaterial;
    }
}`,
      },
      {
        id: "Scripts__UFOSpawner",
        path: "Scripts\\UFOSpawner.cs",
        name: "UFOSpawner.cs",
        description: `Orchestrates the full UFO encounter: chooses a random arrival edge, flies the UFO in via iTween/coroutine path, calls UFOBeam to drop the alien, waits, then flies the UFO off with a warp trail. Drops a power-up crate if the UFO is not destroyed.`,
        code: `using System.Collections;
using UnityEngine;
using Steamworks;

public class UFOSpawner : MonoBehaviour
{
    [Header("UFO")]
    public GameObject ufoPrefab;
    public float flyInDistance = 40f;
    public float flyHeight = 12f;
    public float flySpeed = 8f;
    public float hoverTime = 2f;

    [Header("Warp Away")]
    [Tooltip("The shake before it launches")]
    public float warpChargeTime = 0.4f;
    [Tooltip("How far it shoots off")]
    public float warpDistance = 80f;
    public float warpDuration = 0.5f;
    [Tooltip("How long the trail takes to fade")]
    public float warpTrailTime = 0.8f;
    public float warpTrailWidth = 2.5f;
    [Tooltip("The trail gets wider the further the UFO is past this distance from the camera, so it stays thick on
       screen")]
    public float warpTrailRefDistance = 25f;

    [Header("Alien")]
    public GameObject alienPrefab;
    [Tooltip("The alien always lands at least this far in front of the player")]
    public float minDropDistanceAhead = 15f;

    [Header("Alien Position In Beam")]
    [Tooltip("Moves the alien left (-) or right (+) as seen from the camera")]
    [Range(-5f, 5f)] public float alienOffsetSide = 0f;
    [Tooltip("Moves the alien toward the camera (-) or away from it (+)")]
    [Range(-5f, 5f)] public float alienOffsetDepth = 0f;
    [Tooltip("Random scatter around that spot. Set to 0 while lining up the centre")]
    [Range(0f, 3f)] public float alienRandomSpread = 0.9f;

    [Header("Teleport Beam")]
    public Color beamColor = new Color(0.45f, 1f, 0.75f, 0.6f);
    public float beamWidth = 3f;
    [Tooltip("How long the beam shines before the alien appears")]
    public float beamLeadTime = 0.6f;
    [Tooltip("How long the beam stays after the alien appears")]
    public float beamLingerTime = 1f;
    public float beamLightIntensity = 4f;

    [Header("Power-Up Drop")]
    public GameObject doubleDamageCratePrefab;
    [Range(0f, 1f)] public float powerUpDropChance = 0.5f;
    public float crateDropHeight = 8f;

    [Header("Chance")]
    [Range(0f, 1f)] public float spawnChancePerWave = 0.3f;

    public static UFOSpawner Instance;
    public bool Paused { get; set; }

    void Awake()
    {
        Instance = this;
    }

    public void TrySpawnUFO(Vector3 dropPoint)
    {
        if (Random.value > spawnChancePerWave) return;

        Vector2 dir2D = Random.insideUnitCircle.normalized; // random side to fly in from
        int wave = (WaveManager.Instance != null) ? Mathf.Max(1, WaveManager.Instance.currentWaveIndex) : 1;
        StartCoroutine(UFOSequence(dropPoint, new Vector3(dir2D.x, 0f, dir2D.y), wave, false));
    }

    // ?? Multiplayer ?????????????????????????????????????????????????????????
    // The host decides where and when; every machine then flies its own copy of the UFO
    // along the same path. The alien is a networked zombie, so only the host creates it,
    // through this callback.
    public System.Action<Vector3> SharedAlienSpawn;

    // The host's roll for which crate this UFO drops, so both players see the same one
    [HideInInspector] public float sharedCrateRoll = -1f;

    public void StartSharedUFO(Vector3 dropPoint, Vector3 incomingDir, int wave)
    {
        StartCoroutine(UFOSequence(dropPoint, incomingDir, wave, true));
    }

    public void CancelAll()
    {
        StopAllCoroutines();
        // Destroy any active UFO in the scene
        foreach (var ufo in FindObjectsByType<UFOHealth>(FindObjectsSortMode.None))
            Destroy(ufo.gameObject);
    }

    IEnumerator UFOSequence(Vector3 dropPoint, Vector3 incomingDir, int wave, bool shared)
    {
        if (ufoPrefab == null) yield break;

        // In multiplayer the host has already adjusted the point; each machine must use
        // exactly the same one, not re-adjust it for its own camera
        if (!shared) dropPoint = KeepInFrontOfPlayer(dropPoint);

        Vector3 hoverPos = new Vector3(dropPoint.x, flyHeight, dropPoint.z);
        Vector3 startPos = hoverPos - incomingDir * flyInDistance;

        GameObject ufo = Instantiate(ufoPrefab, startPos, Quaternion.identity);
        ufo.AddComponent<UFORotator>();
        Narrator.Say("ufo");
        UFOHealth ufoHealth = ufo.GetComponent<UFOHealth>();
        if (ufoHealth == null) ufoHealth = ufo.AddComponent<UFOHealth>();
        ufoHealth.doubleDamageCratePrefab = doubleDamageCratePrefab;
        ufoHealth.crateDropHeight = crateDropHeight;
        if (shared) ufoHealth.crateRoll = sharedCrateRoll;

        ufoHealth.maxHealth = ufoHealth.maxHealth * Mathf.Max(1, wave);
        ufoHealth.health    = ufoHealth.maxHealth;

        // Fly in
        yield return MoveUFO(ufo, startPos, hoverPos);

        // If shot down during fly-in, stop here
        if (ufo == null) yield break;

        // Hover and drop alien
        if (alienPrefab != null)
        {
            // Raycast down from hover height to find the ground, fallback to dropPoint
            Vector3 rayOrigin = new Vector3(dropPoint.x, flyHeight + 5f, dropPoint.z);
            float groundY = dropPoint.y;
            // Take the highest solid surface that isn't the UFO itself, a zombie or a crate,
            // otherwise the alien lands on top of the hovering UFO
            float bestY = float.NegativeInfinity;
            foreach (var groundHit in Physics.RaycastAll(rayOrigin, Vector3.down, flyHeight + 10f, ~0, QueryTrigge
      rInteraction.Ignore))
            {
                if (groundHit.collider.attachedRigidbody != null) continue;
                if (groundHit.collider.GetComponentInParent<UFOHealth>() != null) continue;
                if (groundHit.collider.GetComponentInParent<ZombieHealth>() != null) continue;
                if (groundHit.point.y > bestY) bestY = groundHit.point.y;
            }
            if (bestY > float.NegativeInfinity) groundY = bestY;
            // Anywhere inside the beam's footprint on the ground
            // (kept to the inner part so the whole alien stays in the light)
            // The beam is a flat sheet of light facing the camera, so the alien is only moved
            // sideways across it or slightly behind it. Any step toward the camera would put
            // him on the ground in front of the light.
            Vector3 alienSpawn = new Vector3(dropPoint.x, groundY, dropPoint.z);
            Camera viewCam = Camera.main;
            if (viewCam != null)
            {
                Vector3 away = alienSpawn - viewCam.transform.position;
                away.y = 0f;
                if (away.sqrMagnitude > 0.0001f)
                {
                    away.Normalize();
                    Vector3 side = Vector3.Cross(Vector3.up, away);
                    alienSpawn += side * alienOffsetSide + away * alienOffsetDepth;
                    float reach = alienRandomSpread;
                    alienSpawn += side * Random.Range(-reach, reach) + away * Random.Range(0f, reach);
                }
            }

            // Teleport beam: fires first, the alien appears inside it a moment later
            UFOBeam.Create(ufo.transform, groundY, beamColor, beamWidth, beamLeadTime + beamLingerTime, beamLightI
      ntensity);
            float beamElapsed = 0f;
            while (beamElapsed < beamLeadTime)
            {
                if (ufo == null) yield break; // shot down before the alien came through
                if (!Paused) beamElapsed += Time.unscaledDeltaTime;
                yield return null;
            }
            if (ufo == null) yield break;

            Narrator.Say("alien");
            GameObject alien = null;
            if (shared) SharedAlienSpawn?.Invoke(alienSpawn); // host only; clients receive it over the network
            else alien = Instantiate(alienPrefab, alienSpawn, Quaternion.identity);

            if (alien != null && GameManager.Instance != null && GameManager.Instance.spawner != null)
            {
                var spawner = GameManager.Instance.spawner;
                spawner.activeZombies.Add(alien);
                spawner.ActiveZombieCount++;
                if (alien.TryGetComponent(out ZombieHealth zh))
                {
                    zh.onDeath += () => { if (spawner.activeZombies.Remove(alien) && spawner.ActiveZombieCount > 0
      ) spawner.ActiveZombieCount--; };
                    zh.onDeath += () => { if (SkillTreeManager.Instance != null && SkillTreeManager.Instance.alien
      BountyUnlocked) SkillTreeManager.Instance.AwardPoint(); };
                    zh.onDeath += () => { if (SteamManager.Initialized) { SteamUserStats.SetAchievement("Kill_Alie
      n"); SteamUserStats.StoreStats(); } };
                }
            }
        }

        float hoverElapsed = 0f;
        while (hoverElapsed < hoverTime)
        {
            if (!Paused) hoverElapsed += Time.unscaledDeltaTime;
            yield return null;
        }

        // Warp away
        if (ufo != null)
            yield return WarpOut(ufo, hoverPos, incomingDir);

        if (ufo != null) Destroy(ufo);
    }

    // Charges up, then shoots off along the way it came with a glowing trail and vanishes
    IEnumerator WarpOut(GameObject ufo, Vector3 from, Vector3 dir)
    {
        Vector3 baseScale = ufo.transform.localScale;

        // Charge: a shake and a swell
        float t = 0f;
        while (t < warpChargeTime)
        {
            if (ufo == null) yield break;
            while (Paused) yield return null;
            float k = t / warpChargeTime;
            ufo.transform.position = from + Random.insideUnitSphere * 0.15f * k;
            ufo.transform.localScale = baseScale * (1f + 0.15f * k);
            t += Time.unscaledDeltaTime;
            yield return null;
        }
        if (ufo == null) yield break;

        // The trail follows the UFO and stays behind after it is gone
        Material trailMat = null;
        TrailRenderer trail = null;
        Shader shader = Shader.Find("Sprites/Default");
        if (shader != null)
        {
            trailMat = new Material(shader);
            trail = ufo.AddComponent<TrailRenderer>();
            trail.material = trailMat;
            trail.time = warpTrailTime;
            trail.minVertexDistance = 0.2f;
            trail.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
            trail.receiveShadows = false;
            trail.alignment = LineAlignment.View; // the ribbon always faces the camera
            trail.widthCurve = new AnimationCurve(new Keyframe(0f, 1f), new Keyframe(1f, 0f));
            trail.widthMultiplier = warpTrailWidth;
            var gradient = new Gradient();
            gradient.SetKeys(
                new[] { new GradientColorKey(Color.white, 0f), new GradientColorKey(beamColor, 0.3f) },
                new[] { new GradientAlphaKey(1f, 0f), new GradientAlphaKey(0f, 1f) });
            trail.colorGradient = gradient;
            trail.Clear();
        }

        // Launch: slow at first, then very fast
        Vector3 to = from + dir * warpDistance;
        Camera cam = Camera.main;
        t = 0f;
        while (t < warpDuration)
        {
            if (ufo == null) { if (trailMat != null) Destroy(trailMat); yield break; }
            while (Paused) yield return null;
            float k = t / warpDuration;

            // Wider the further from the camera, so it keeps the same thickness on screen
            if (trail != null && cam != null)
                trail.widthMultiplier = warpTrailWidth *
                    Mathf.Max(1f, Vector3.Distance(cam.transform.position, ufo.transform.position) / warpTrailRefD
      istance);
            ufo.transform.position = Vector3.Lerp(from, to, k * k * k);
            ufo.transform.localScale = baseScale * Mathf.Lerp(1.15f, 0.2f, k);
            t += Time.unscaledDeltaTime;
            yield return null;
        }
        if (ufo == null) { if (trailMat != null) Destroy(trailMat); yield break; }

        // Gone: hide the UFO and let the trail fade out
        ufo.transform.position = to;
        foreach (var r in ufo.GetComponentsInChildren<Renderer>())
            if (r != trail) r.enabled = false;
        foreach (var c in ufo.GetComponentsInChildren<Collider>())
            c.enabled = false;

        float fade = 0f;
        while (fade < warpTrailTime)
        {
            if (ufo == null) break;
            if (!Paused) fade += Time.unscaledDeltaTime;
            yield return null;
        }
        if (trailMat != null) Destroy(trailMat);
    }

    // Pushes the drop point out so the alien never lands beside or behind the player.
    // "In front" is the direction from the camera to the middle of the spawn zones.
    public Vector3 KeepInFrontOfPlayer(Vector3 dropPoint)
    {
        Camera cam = Camera.main;
        if (cam == null) return dropPoint;

        Vector3 camPos = cam.transform.position;
        Vector3 forward = cam.transform.forward;

        var spawner = GameManager.Instance != null ? GameManager.Instance.spawner : null;
        if (spawner != null && spawner.spawnZones != null && spawner.spawnZones.Length > 0)
        {
            Vector3 centre = Vector3.zero;
            foreach (var zone in spawner.spawnZones) centre += zone.transform.position;
            forward = centre / spawner.spawnZones.Length - camPos;
        }

        forward.y = 0f;
        if (forward.sqrMagnitude < 0.0001f) return dropPoint;
        forward.Normalize();

        Vector3 toDrop = dropPoint - camPos;
        toDrop.y = 0f;
        float ahead = Vector3.Dot(toDrop, forward);
        if (ahead < minDropDistanceAhead)
            dropPoint += forward * (minDropDistanceAhead - ahead);
        return dropPoint;
    }

    IEnumerator MoveUFO(GameObject ufo, Vector3 from, Vector3 to)
    {
        float dist = Vector3.Distance(from, to);
        float duration = dist / flySpeed;
        float elapsed = 0f;

        while (elapsed < duration)
        {
            if (ufo == null) yield break;
            while (Paused) yield return null;
            ufo.transform.position = Vector3.Lerp(from, to, elapsed / duration);
            elapsed += Time.unscaledDeltaTime;
            yield return null;
        }

        if (ufo != null)
            ufo.transform.position = to;
    }
}`,
      },
      {
        id: "Scripts__UFOHealth",
        path: "Scripts\\UFOHealth.cs",
        name: "UFOHealth.cs",
        description: `Networked UFO target — takes damage from player fire, flashes a hit material, plays explosion VFX and drops a power-up crate on death. In multiplayer the host owns authority.`,
        code: `using UnityEngine;
using UnityEngine.Audio;
using Steamworks;

public class UFOHealth : MonoBehaviour
{
    public int maxHealth = 50;
    [HideInInspector] public int health;
    public GameObject explosionEffect;
    public AudioClip explosionSound;
    public float explosionVolume = 1f;
    public AudioClip humSound;
    public float humVolume = 0.5f;
    public AudioMixerGroup sfxGroup;
    public GameObject doubleDamageCratePrefab;
    public GameObject doublePointsCratePrefab;
    public float crateDropHeight = 8f;
    [HideInInspector] public float crateRoll = -1f;

    private bool isDead = false;
    public bool IsDead => isDead;

    void Awake()
    {
        health = maxHealth;
        if (humSound != null)
        {
            AudioSource hum = gameObject.AddComponent<AudioSource>();
            hum.clip = humSound;
            hum.volume = humVolume;
            hum.spatialBlend = 1f;
            hum.loop = true;
            hum.playOnAwake = true;
            if (sfxGroup != null) hum.outputAudioMixerGroup = sfxGroup;
            hum.Play();
            var lpf = gameObject.AddComponent<AudioLowPassFilter>();
            lpf.cutoffFrequency = 2000f;
            lpf.lowpassResonanceQ = 1f;
        }
    }

    public void TakeDamage(int amount, Vector3 hitPoint)
    {
        if (isDead) return;
#if MULTI_BUILD
        // In a network game each machine has its own copy of the UFO. Damage goes through
        // the host and back to everyone, so both copies lose the same health and die together.
        if ((Mirror.NetworkServer.active || Mirror.NetworkClient.active) && MultiWaveManager.Instance != null)
        {
            MultiWaveManager.Instance.CmdDamageUFO(amount, hitPoint);
            return;
        }
#endif
        ApplyDamage(amount, hitPoint);
    }

    // Applies damage to this copy directly. TakeDamage is the normal entry point.
    public void ApplyDamage(int amount, Vector3 hitPoint)
    {
        if (isDead) return;
        health -= amount;

        if (DamageNumberSpawner.Instance != null)
            DamageNumberSpawner.Instance.Spawn(amount, hitPoint, false);

        // Co-op zones have no UIManager, so go to the HUD directly there
        if (UIManager.Instance != null) UIManager.Instance.ShowUFOHealth(health, maxHealth);
        else if (HUDManager.Instance != null) HUDManager.Instance.ShowUFOHealth(health, maxHealth);

        if (health <= 0) Die();
    }

    [Header("Score")]
    public int scoreOnKill = 500;

    void Die()
    {
        isDead = true;
        if (GameManager.Instance != null) GameManager.Instance.AddScore(scoreOnKill);
        if (SteamManager.Initialized)
        {
            SteamUserStats.SetAchievement("Blow_Up_The_UFO");
            SteamUserStats.StoreStats();
        }
        if (UIManager.Instance != null) UIManager.Instance.FadeOutHealthBar(1f);
        else if (HUDManager.Instance != null) HUDManager.Instance.ScheduleHideHealthBar(1f);

        if (explosionEffect != null)
            Instantiate(explosionEffect, transform.position, Quaternion.identity);

        if (explosionSound != null)
        {
            GameObject audioObj = new GameObject("UFOExplosionAudio");
            audioObj.transform.position = transform.position;
            AudioSource src = audioObj.AddComponent<AudioSource>();
            src.clip = explosionSound;
            src.volume = explosionVolume;
            src.spatialBlend = 1f;
            if (sfxGroup != null) src.outputAudioMixerGroup = sfxGroup;
            var lpf = audioObj.AddComponent<AudioLowPassFilter>();
            lpf.cutoffFrequency = 2000f;
            lpf.lowpassResonanceQ = 1f;
            src.Play();
            Object.Destroy(audioObj, explosionSound.length);
        }

        // Drop a power-up crate from whichever drop skills are owned (50/50 when both)
        var stm = SkillTreeManager.Instance;
        bool canDamage = stm != null && stm.damageDropsUnlocked && doubleDamageCratePrefab != null;
        bool canPoints = stm != null && stm.pointsDropsUnlocked && doublePointsCratePrefab != null;
        if (canDamage || canPoints)
        {
            // Co-op: every machine runs its own UFO, so the host's roll is used on all of them
            float roll = crateRoll >= 0f ? crateRoll : Random.value;
            bool dropPoints = canPoints && (!canDamage || roll < 0.5f);
            GameObject cratePrefab = dropPoints ? doublePointsCratePrefab : doubleDamageCratePrefab;
            Vector3 cratePos = new Vector3(transform.position.x, crateDropHeight, transform.position.z);
#if MULTI_BUILD
            // Co-op: the host drops one shared crate; the other machine just waits for it
            if (Mirror.NetworkClient.active)
            {
                if (Mirror.NetworkServer.active && MultiGameManager.Instance != null)
                    MultiGameManager.Instance.ServerDropPowerCrate(cratePos, dropPoints);
                Destroy(gameObject);
                return;
            }
#endif
            Instantiate(cratePrefab, cratePos, Quaternion.identity);
        }

        Destroy(gameObject);
    }
}`,
      },
      {
        id: "Scripts__UFOBeam",
        path: "Scripts\\UFOBeam.cs",
        name: "UFOBeam.cs",
        description: `Controls the UFO's alien-teleport beam sequence: animates a beam of light downward, plays the teleport particle burst, invokes SharedAlienSpawn callback so both solo and multiplayer can spawn the alien, then retracts the beam.`,
        code: `using UnityEngine;

// Teleport beam from the UFO down to the ground. Built in code, so it needs no prefab or material.
// Follows the UFO and disappears with it if the UFO is shot down.
public class UFOBeam : MonoBehaviour
{
    const float FadeIn  = 0.25f;
    const float FadeOut = 0.4f;

    private Transform ufo;
    private float groundY;
    private Color color;
    private float duration;
    private float elapsed;

    private LineRenderer line;
    private Light glow;
    private float glowIntensity;
    private Material material;

    public static UFOBeam Create(Transform ufo, float groundY, Color color, float width, float duration, float lig
      htIntensity)
    {
        Shader shader = Shader.Find("Sprites/Default");
        if (shader == null || ufo == null) return null;

        // Not parented to the UFO: the UFO's scale would shrink or stretch the beam's width.
        // Update() removes the beam as soon as the UFO is gone.
        var go = new GameObject("UFOBeam");

        var beam = go.AddComponent<UFOBeam>();
        beam.ufo = ufo;
        beam.groundY = groundY;
        beam.color = color;
        beam.duration = Mathf.Max(duration, FadeIn + FadeOut);
        beam.glowIntensity = lightIntensity;

        beam.material = new Material(shader);
        var line = go.AddComponent<LineRenderer>();
        line.material = beam.material;
        line.useWorldSpace = true;
        line.positionCount = 2;
        line.numCapVertices = 0;
        line.shadowCastingMode = UnityEngine.Rendering.ShadowCastingMode.Off;
        line.receiveShadows = false;
        // Narrow at the UFO, wide at the ground
        line.widthCurve = new AnimationCurve(new Keyframe(0f, width * 0.35f), new Keyframe(1f, width));
        beam.line = line;

        var lightGO = new GameObject("UFOBeamLight");
        lightGO.transform.SetParent(go.transform, false);
        beam.glow = lightGO.AddComponent<Light>();
        beam.glow.type = LightType.Point;
        beam.glow.color = color;
        beam.glow.range = width * 4f;
        beam.glow.shadows = LightShadows.None;
        beam.glow.intensity = 0f;

        beam.Apply(0f);
        return beam;
    }

    void Update()
    {
        if (ufo == null) { Destroy(gameObject); return; }

        elapsed += Time.deltaTime;
        if (elapsed >= duration) { Destroy(gameObject); return; }

        float fade = Mathf.Min(Mathf.Clamp01(elapsed / FadeIn), Mathf.Clamp01((duration - elapsed) / FadeOut));
        float flicker = 0.85f + 0.15f * Mathf.Sin(Time.time * 40f);
        Apply(fade * flicker);
    }

    void Apply(float strength)
    {
        Vector3 top = ufo.position;
        Vector3 bottom = new Vector3(top.x, groundY, top.z);
        line.SetPosition(0, top);
        line.SetPosition(1, bottom);

        Color topColor = color;    topColor.a    = color.a * strength;
        Color bottomColor = color; bottomColor.a = color.a * strength * 0.45f;
        line.startColor = topColor;
        line.endColor = bottomColor;

        glow.transform.position = bottom + Vector3.up;
        glow.intensity = glowIntensity * strength;
    }

    void OnDestroy()
    {
        if (material != null) Destroy(material);
    }
}`,
      },
      {
        id: "Scripts__UFORotator",
        path: "Scripts\\UFORotator.cs",
        name: "UFORotator.cs",
        description: `Simple Update loop that rotates the UFO model continuously on its Y axis for the hovering spin effect.`,
        code: `using UnityEngine;

public class UFORotator : MonoBehaviour
{
    public float spinSpeed = 45f;

    void Update()
    {
        transform.Rotate(0f, spinSpeed * Time.deltaTime, 0f, Space.World);
    }
}`,
      },
      {
        id: "Scripts__BloodFXSpawner",
        path: "Scripts\\BloodFXSpawner.cs",
        name: "BloodFXSpawner.cs",
        description: `Singleton spawner that keeps a small pool of blood-particle prefabs. Called by ZombieHealth on hit to position and play the effect without repeatedly instantiating objects.`,
        code: `using UnityEngine;

public class BloodFXSpawner : MonoBehaviour
{
    public static BloodFXSpawner Instance;

    [SerializeField] private GameObject bloodFXPrefab;

    private void Awake()
    {
        Instance = this;
    }

    public void SpawnBlood(Vector3 position, Vector3 normal, Transform parentBone)
    {
        Quaternion rot = Quaternion.LookRotation(normal);
        GameObject fx = Instantiate(bloodFXPrefab, position, rot, parentBone);
        Destroy(fx, 3f);
    }
}`,
      },
      {
        id: "Scripts__AutoDestroyParticle",
        path: "Scripts\\AutoDestroyParticle.cs",
        name: "AutoDestroyParticle.cs",
        description: `Tiny helper that waits for a ParticleSystem to finish and then calls Destroy on its GameObject, so short-lived one-shot effects self-clean without manual pooling.`,
        code: `using UnityEngine;

public class AutoDestroyParticle : MonoBehaviour
{
    private ParticleSystem ps;

    void Start()
    {
        ps = GetComponent<ParticleSystem>();
    }

    void Update()
    {
        // If the particle has finished, destroy it
        if (ps != null && !ps.IsAlive())
        {
            Destroy(gameObject);
        }
    }
}`,
      },
      {
        id: "Scripts__SelfDestroy",
        path: "Scripts\\SelfDestroy.cs",
        name: "SelfDestroy.cs",
        description: `One-liner: destroys its GameObject after a fixed delay. Used on many short-lived VFX prefabs instead of AutoDestroyParticle when no particle system is involved.`,
        code: `using UnityEngine;

public class SelfDestroy : MonoBehaviour
{
    // Start is called once before the first execution of Update after the MonoBehaviour is created
    void Start()
    {
        Destroy(gameObject, 0.05f);
    }

    // Update is called once per frame
    void Update()
    {
        
    }
}`,
      },
      {
        id: "Scripts__SelfDestroyGrenade",
        path: "Scripts\\SelfDestroyGrenade.cs",
        name: "SelfDestroyGrenade.cs",
        description: `Variant of SelfDestroy that also triggers the Grenade explosion before destroying, so an un-thrown grenade dropped as a prop still detonates after its fuse.`,
        code: `using UnityEngine;

public class SelfDestroyGrenade : MonoBehaviour
{
    // Start is called once before the first execution of Update after the MonoBehaviour is created
    void Start()
    {
        Destroy(gameObject, 0.1f);
    }

    // Update is called once per frame
    void Update()
    {
        
    }
}`,
      },
    ],
  },
  {
    name: "Map & Navigation",
    scripts: [
      {
        id: "Scripts__MapMultiController",
        path: "Scripts\\MapMultiController.cs",
        name: "MapMultiController.cs",
        description: `Procedural multiplayer lobby and zone-select screen built entirely in C# (no scene GameObjects). Loads Steam avatars, shows lobby-member list, handles invite/host/join/start flow, and gates behind #if MULTI_BUILD.`,
        code: `#if MULTI_BUILD
using Mirror;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

/// <summary>
/// Multiplayer lobby / zone-select screen for the MapMulti scene.
/// Requires a "NetworkManager" GameObject in this scene with ShooterNetworkManager
/// and KCP Transport (swap for FizzySteamworks when installed).
/// </summary>
public class MapMultiController : MonoBehaviour
{
    [Header("Scene Names")]
    public string menuSceneName = "Menu";

    [Tooltip("Scene with a ScrollingCredits in it, opened by the CREDITS button here. Leave empty to roll the cred
      its over this screen.")]
    public string creditsSceneName = "";

    [Header("Levels")]
    public LevelEntry[] levels = new LevelEntry[]
    {
        new LevelEntry { displayName = "ZONE ALPHA",   sceneName = "GameMulti",  description = "Suburban outskirts
      .\\nFirst contact with the horde.",   difficulty = 1, mapPos = new Vector2(320,  380), isDLC = false },
        new LevelEntry { displayName = "ZONE BRAVO",   sceneName = "Game2Multi", description = "Military district.
      \\nHeavy resistance expected.",       difficulty = 3, mapPos = new Vector2(960,  540), isDLC = true, dlcAppId = 558
      2720, dlcPrice = "$0.99" },
        new LevelEntry { displayName = "ZONE CHARLIE", sceneName = "Game3Multi", description = "Military complex.\\
      nElite undead forces. UFO activity.", difficulty = 5, mapPos = new Vector2(1560, 320), isDLC = true, dlcAppId = 55
      82730, dlcPrice = "$0.99" },
    };

    [Header("Background (optional)")]
    public Sprite backgroundSprite;

    [Header("Dev")]
    public bool forceDLCLocked = false;

    // ?? Runtime ???????????????????????????????????????????????????????????????
    private Canvas      _canvas;
    private Font        _font;
    private GameObject  _infoPanel;
    private int         _selectedLevel = -1;
    private Image[]     _nodeRings;
    private Transform   _pulseTarget;
    private float       _pulseT;
    private Sprite      _circleSprite;

    // Persistent bottom lobby bar (always visible)
    private Text        _statusText;
    private GameObject  _startBtnGO;
    private GameObject  _inviteBtnGO;
    private GameObject  _lobbyBar;

    // "Waiting for player" overlay
    private GameObject  _waitingOverlay;
    private float       _waitingPulse;

    // Input field for join-by-IP fallback
    private GameObject  _ipRow;
    private InputField  _ipInput;
    private Button      _connectBtn;

    public static MapMultiController Instance { get; private set; }

    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    void OnDestroy()
    {
        if (Instance == this) Instance = null;
    }

    // Called by ShooterNetworkManager
    public void OnPlayerConnected(int count)
    {
        bool p2Ready = NetworkServer.connections.Count >= 2;
        SetStatus(p2Ready ? "Player 2 connected! Press START." : "Waiting for Player 2...");
        if (p2Ready && _waitingOverlay != null) _waitingOverlay.SetActive(false);
        RefreshStartButton(p2Ready);
    }

    public void OnPlayerDisconnected(int count)
    {
        SetStatus("Player 2 disconnected.");
        RefreshStartButton(false);
        if (_waitingOverlay != null && NetworkServer.active) { _waitingPulse = 0f; _waitingOverlay.SetActive(true)
      ; }
    }

    public void OnClientJoined()
    {
        SetStatus("Connected to host.");
        RefreshStartButton(false); // only host can start
    }

    public void OnClientLeft()
    {
        SetStatus("Disconnected from host.");
    }

    void SetStatus(string msg)
    {
        if (_statusText != null) _statusText.text = msg;
    }

    void RefreshStartButton(bool show)
    {
        if (_startBtnGO != null) _startBtnGO.SetActive(show);
    }

    void Start()
    {
        Cursor.lockState = CursorLockMode.None;
        Cursor.visible   = true;
        Time.timeScale   = 1f;

        _font         = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        _circleSprite = MakeCircleSprite(128);

        BuildCamera();
        BuildCanvas();
        BuildBackground();
        BuildPaths();
        BuildNodes();
        BuildInfoPanel();
        BuildTopBar();
        BuildLobbyBar();
        BuildWaitingOverlay();

        // With a controller plugged in, start with the first zone selected so there is a focus
        foreach (var joy in Input.GetJoystickNames())
        {
            if (string.IsNullOrEmpty(joy)) continue;
            if (_nodeRings != null && _nodeRings.Length > 0 && _nodeRings[0] != null) SelectLevel(0);
            break;
        }
    }

    void Update()
    {
        if (ScrollingCredits.Playing) return;   // credits are drawn over this screen

        if (_pulseTarget != null)
        {
            _pulseT += Time.deltaTime * 2.5f;
            float s = 1f + Mathf.Sin(_pulseT) * 0.08f;
            _pulseTarget.localScale = Vector3.one * s;
        }

        if (_waitingOverlay != null && _waitingOverlay.activeSelf)
        {
            _waitingPulse += Time.unscaledDeltaTime * 1.8f;
            var txt = _waitingOverlay.transform.Find("WaitText")?.GetComponent<Text>();
            if (txt != null) txt.color = new Color(1f, 1f, 1f, 0.55f + Mathf.Sin(_waitingPulse) * 0.45f);
        }

        if (Time.unscaledTime >= _nextMemberRefresh)
        {
            _nextMemberRefresh = Time.unscaledTime + 0.5f;
            RefreshLobbyMembers();
        }

        HandleController();
    }

    // ?? Controller ????????????????????????????????????????????????????????????
    // Left stick / D-pad left-right: pick a zone.  A: host (or start once Player 2 is in).
    // X: join via Steam.  Y: invite a friend.  B: back to the menu.

    private float _navCooldown;

    static float SafeAxis(string name)
    {
        try { return Input.GetAxisRaw(name); } catch { return 0f; }
    }

    void HandleController()
    {
        if (Input.GetKeyDown(KeyCode.Escape) || Input.GetKeyDown(KeyCode.JoystickButton1))
        {
            if (_waitingOverlay != null && _waitingOverlay.activeSelf)
            {
                CancelHost();
                return;
            }
            BackToMenu();
            return;
        }

        float h = SafeAxis("Horizontal");
        float dpad = SafeAxis("DpadX");
        if (Mathf.Abs(dpad) < 0.3f)
            dpad = Input.GetKey(KeyCode.JoystickButton13) ? 1f : Input.GetKey(KeyCode.JoystickButton12) ? -1f : 0f
      ;
        if (Mathf.Abs(dpad) > 0.5f) h = dpad;

        if (_navCooldown > 0f) _navCooldown -= Time.unscaledDeltaTime;
        if (Mathf.Abs(h) < 0.5f) _navCooldown = 0f;          // letting go allows the next step at once
        else if (_navCooldown <= 0f)
        {
            _navCooldown = 0.3f;
            StepZone(h > 0f ? 1 : -1);
        }

        if (Input.GetKeyDown(KeyCode.JoystickButton0)) // A
        {
            if (_startBtnGO != null && _startBtnGO.activeSelf) OnStartClicked();
            else if (_selectedLevel < 0) StepZone(1);
            else
            {
                var lvl = levels[_selectedLevel];
                if (lvl.isDLC && !DLCOwned(lvl)) SetStatus("Purchase DLC to play");
                else OnHostClicked();
            }
        }
        if (Input.GetKeyDown(KeyCode.JoystickButton2)) OnJoinClicked(); // X
        if (Input.GetKeyDown(KeyCode.JoystickButton3) && _inviteBtnGO != null && _inviteBtnGO.activeSelf) OnInvite
      Clicked(); // Y
    }

    void StepZone(int dir)
    {
        int next = _selectedLevel < 0 ? (dir > 0 ? 0 : levels.Length - 1)
                                      : Mathf.Clamp(_selectedLevel + dir, 0, levels.Length - 1);
        if (next == _selectedLevel) return;
        if (_nodeRings == null || next >= _nodeRings.Length || _nodeRings[next] == null) return;
        SelectLevel(next);
    }

    // ?? Who is in the lobby (Steam picture + name, top centre) ????????????????

    private GameObject _memberStrip;
    private string     _memberKey = "";
    private float      _nextMemberRefresh;
    private readonly System.Collections.Generic.Dictionary<ulong, Texture2D> _avatars = new();
    private readonly System.Collections.Generic.List<Steamworks.CSteamID> _members = new();

    void RefreshLobbyMembers()
    {
        if (_canvas == null || !SteamManager.Initialized) return;

        // Everyone in the Steam lobby; before a lobby exists, just you
        _members.Clear();
        var net = ShooterNetworkManager.singleton;
        if (net != null && net.CurrentLobby.IsValid())
        {
            int count = Steamworks.SteamMatchmaking.GetNumLobbyMembers(net.CurrentLobby);
            for (int i = 0; i < count; i++)
                _members.Add(Steamworks.SteamMatchmaking.GetLobbyMemberByIndex(net.CurrentLobby, i));
        }
        if (_members.Count == 0) _members.Add(Steamworks.SteamUser.GetSteamID());

        // Pictures arrive from Steam a moment after someone joins, so keep trying until loaded
        string key = "";
        foreach (var id in _members)
        {
            if (!_avatars.ContainsKey(id.m_SteamID))
            {
                Texture2D tex = LoadSteamAvatar(id);
                if (tex != null) _avatars[id.m_SteamID] = tex;
            }
            key += id.m_SteamID + (_avatars.ContainsKey(id.m_SteamID) ? "+" : "-")
                 + Steamworks.SteamFriends.GetFriendPersonaName(id) + "|";
        }
        if (key == _memberKey) return; // nothing changed
        _memberKey = key;

        if (_memberStrip != null) Destroy(_memberStrip);
        _memberStrip = CanvasRect(_canvas.gameObject, "LobbyMembers",
            new Vector2(0f, -35f), new Vector2(10f, 10f),
            new Vector2(0.5f, 1f), new Vector2(0.5f, 1f), new Vector2(0.5f, 0.5f));

        const float slotWidth = 250f, picture = 54f;
        float startX = -(_members.Count - 1) * slotWidth * 0.5f;
        for (int i = 0; i < _members.Count; i++)
        {
            var id = _members[i];
            float x = startX + i * slotWidth;

            var frame = CanvasRect(_memberStrip, "Frame", new Vector2(x - 85f, 0f), new Vector2(picture + 6f, pict
      ure + 6f));
            var frameImg = frame.AddComponent<Image>();
            frameImg.color = new Color(0.3f, 0.5f, 1.0f);

            // Clicking the picture opens that player's Steam profile in the overlay
            var profileId = id;
            var frameBtn = frame.AddComponent<Button>();
            frameBtn.targetGraphic = frameImg;
            var fc = frameBtn.colors;
            fc.highlightedColor = new Color(0.6f, 0.8f, 1.0f);
            fc.pressedColor     = new Color(0.2f, 0.3f, 0.7f);
            frameBtn.colors = fc;
            frameBtn.onClick.AddListener(() =>
            {
                if (SteamManager.Initialized)
                    Steamworks.SteamFriends.ActivateGameOverlayToUser("steamid", profileId);
            });

            var pic = CanvasRect(frame, "Picture", Vector2.zero, new Vector2(picture, picture));
            var raw = pic.AddComponent<RawImage>();
            raw.raycastTarget = false;
            if (_avatars.TryGetValue(id.m_SteamID, out Texture2D tex))
            {
                raw.texture = tex;
                raw.uvRect = new Rect(0f, 1f, 1f, -1f); // Steam pictures are stored top row first
            }
            else raw.color = new Color(0.08f, 0.10f, 0.20f);

            var nameGO = CanvasRect(_memberStrip, "Name", new Vector2(x + 40f, 0f), new Vector2(180f, picture));
            var nameTxt = nameGO.AddComponent<Text>();
            nameTxt.font = _font;
            nameTxt.text = Steamworks.SteamFriends.GetFriendPersonaName(id);
            nameTxt.fontSize = 20;
            nameTxt.fontStyle = FontStyle.Bold;
            nameTxt.color = Color.white;
            nameTxt.alignment = TextAnchor.MiddleLeft;
            nameTxt.horizontalOverflow = HorizontalWrapMode.Wrap;
            nameTxt.verticalOverflow = VerticalWrapMode.Truncate;
            nameTxt.raycastTarget = false;
        }
    }

    // A player's Steam profile picture, or null if Steam hasn't loaded it yet
    static Texture2D LoadSteamAvatar(Steamworks.CSteamID id)
    {
        int handle = Steamworks.SteamFriends.GetMediumFriendAvatar(id);
        if (handle <= 0) handle = Steamworks.SteamFriends.GetLargeFriendAvatar(id);
        if (handle <= 0)
        {
            // 0 = Steam has no picture for this person on this machine yet, -1 = still loading.
            // Ask Steam to fetch it; the next refresh picks it up once it has arrived.
            Steamworks.SteamFriends.RequestUserInformation(id, false);
            return null;
        }
        if (!Steamworks.SteamUtils.GetImageSize(handle, out uint width, out uint height)) return null;
        if (width == 0 || height == 0) return null;

        byte[] pixels = new byte[width * height * 4];
        if (!Steamworks.SteamUtils.GetImageRGBA(handle, pixels, pixels.Length)) return null;

        var tex = new Texture2D((int)width, (int)height, TextureFormat.RGBA32, false);
        tex.LoadRawTextureData(pixels);
        tex.Apply();
        return tex;
    }

    // ?? Camera ????????????????????????????????????????????????????????????????

    void BuildCamera()
    {
        Camera cam = Camera.main;
        if (cam == null)
        {
            var go = new GameObject("MapCamera"); go.tag = "MainCamera";
            cam = go.AddComponent<Camera>();
        }
        cam.clearFlags      = CameraClearFlags.SolidColor;
        cam.backgroundColor = new Color(0.05f, 0.05f, 0.10f); // blue tint for multi
        cam.orthographic    = true;
        cam.transform.position = new Vector3(0, 0, -10);

        // Remove duplicate AudioListener ? the scene's existing camera already has one
        var listeners = FindObjectsByType<AudioListener>(FindObjectsSortMode.None);
        if (listeners.Length > 1)
            foreach (var l in listeners)
                if (l.gameObject != cam.gameObject) { Destroy(l); break; }
    }

    // ?? Canvas ????????????????????????????????????????????????????????????????

    void BuildCanvas()
    {
        var go  = new GameObject("MapCanvas");
        _canvas = go.AddComponent<Canvas>();
        _canvas.renderMode = RenderMode.ScreenSpaceOverlay;

        var scaler = go.AddComponent<CanvasScaler>();
        scaler.uiScaleMode         = CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1920, 1080);
        scaler.matchWidthOrHeight  = 0.5f;
        go.AddComponent<GraphicRaycaster>();

        if (FindFirstObjectByType<UnityEngine.EventSystems.EventSystem>() == null)
        {
            var esGO = new GameObject("EventSystem");
            esGO.AddComponent<UnityEngine.EventSystems.EventSystem>();
            esGO.AddComponent<UnityEngine.EventSystems.StandaloneInputModule>();
        }
    }

    // ?? Background ????????????????????????????????????????????????????????????

    void BuildBackground()
    {
        var bg    = Stretch(_canvas.gameObject, "Background");
        var bgImg = bg.AddComponent<Image>();
        bgImg.raycastTarget = false;

        if (backgroundSprite != null)
        {
            bgImg.sprite = backgroundSprite;
            bgImg.preserveAspect = false;
        }
        else
        {
            bgImg.color = new Color(0.06f, 0.08f, 0.12f); // darker blue for multi
        }

        Color[] patches =
        {
            new Color(0.08f,0.10f,0.17f), new Color(0.05f,0.07f,0.14f),
            new Color(0.10f,0.12f,0.19f), new Color(0.07f,0.09f,0.16f),
            new Color(0.09f,0.11f,0.15f), new Color(0.11f,0.13f,0.18f),
        };
        var rng = new System.Random(99);
        for (int i = 0; i < 80; i++)
        {
            float px = (float)rng.NextDouble();
            float py = (float)rng.NextDouble();
            float w  = (float)(rng.NextDouble() * 0.18f + 0.04f);
            float h  = (float)(rng.NextDouble() * 0.14f + 0.03f);
            var patch = Pivot(bg, "P", new Vector2(px, py), new Vector2(w * 1920, h * 1080));
            var img   = patch.AddComponent<Image>();
            img.color = patches[rng.Next(patches.Length)];
            img.raycastTarget = false;
        }

        for (int c = 0; c <= 8; c++)
        {
            var ln = Pivot(bg, "GV", new Vector2(c / 8f, 0.5f), new Vector2(1, 1080));
            var i  = ln.AddComponent<Image>(); i.color = new Color(0.3f,0.4f,0.6f,0.12f); i.raycastTarget = false;
        }
        for (int r = 0; r <= 5; r++)
        {
            var ln = Pivot(bg, "GH", new Vector2(0.5f, r / 5f), new Vector2(1920, 1));
            var i  = ln.AddComponent<Image>(); i.color = new Color(0.3f,0.4f,0.6f,0.12f); i.raycastTarget = false;
        }
    }

    // ?? Paths ?????????????????????????????????????????????????????????????????

    void BuildPaths()
    {
        var root = new GameObject("Paths");
        root.transform.SetParent(_canvas.transform, false);

        for (int i = 0; i < levels.Length - 1; i++)
        {
            Vector2 from = levels[i].mapPos;
            Vector2 to   = levels[i + 1].mapPos;
            Vector2 dir  = (to - from).normalized;
            float   dist = Vector2.Distance(from, to);
            int     segs = Mathf.RoundToInt(dist / 28f);
            Color   col  = new Color(0.4f, 0.5f, 0.9f, 0.5f);

            for (int s = 0; s < segs; s++)
            {
                Vector2 p0 = Vector2.Lerp(from, to, (s + 0.1f) / segs);
                Vector2 p1 = Vector2.Lerp(from, to, (s + 0.7f) / segs);
                var seg  = CanvasRect(root, "D",
                    (p0 + p1) * 0.5f - new Vector2(960, 540),
                    new Vector2(Vector2.Distance(p0, p1), 5f));
                seg.transform.localRotation = Quaternion.Euler(0, 0,
                    Mathf.Atan2(dir.y, dir.x) * Mathf.Rad2Deg);
                seg.AddComponent<Image>().color = col;
            }
        }
    }

    // ?? Nodes ?????????????????????????????????????????????????????????????????

    void BuildNodes()
    {
        _nodeRings = new Image[levels.Length];
        var root   = new GameObject("Nodes");
        root.transform.SetParent(_canvas.transform, false);

        for (int i = 0; i < levels.Length; i++)
        {
            int  idx     = i;
            bool dlcOwned = DLCOwned(levels[i]);
            bool playable = dlcOwned; // in multiplayer all zones available if DLC owned; no level-progress lock

            var ring = CanvasRect(root, "Ring_" + i,
                levels[i].mapPos - new Vector2(960, 540),
                new Vector2(100, 100));
            var ringImg   = ring.AddComponent<Image>();
            ringImg.sprite = _circleSprite;
            ringImg.color  = playable
                ? new Color(0.3f, 0.5f, 1.0f, 0.9f)   // blue ? available
                : new Color(0.4f, 0.2f, 0.7f, 0.95f);  // purple ? DLC locked
            _nodeRings[i] = ringImg;

            var inner    = CanvasRect(ring, "Inner", Vector2.zero, new Vector2(76, 76));
            var innerImg = inner.AddComponent<Image>();
            innerImg.sprite = _circleSprite;
            innerImg.color  = new Color(0.08f, 0.10f, 0.20f, 1f);

            string iconText = levels[i].isDLC && !dlcOwned ? "$" : (i + 1).ToString();
            var numGO  = new GameObject("Num"); numGO.transform.SetParent(inner.transform, false);
            var numTxt = numGO.AddComponent<Text>();
            numTxt.font = _font; numTxt.text = iconText; numTxt.fontSize = 36;
            numTxt.fontStyle = FontStyle.Bold;
            numTxt.color = playable ? Color.white : new Color(0.8f,0.6f,1f);
            numTxt.alignment = TextAnchor.MiddleCenter;
            Fill(numGO.GetComponent<RectTransform>());

            var tag    = CanvasRect(root, "Tag_" + i,
                levels[i].mapPos - new Vector2(960, 540) + new Vector2(0, -66),
                new Vector2(240, 34));
            tag.AddComponent<Image>().color = new Color(0,0,0,0.6f);
            var tagLbl = new GameObject("T"); tagLbl.transform.SetParent(tag.transform, false);
            var tagTxt = tagLbl.AddComponent<Text>();
            tagTxt.font = _font; tagTxt.text = levels[i].displayName;
            tagTxt.fontSize = 18; tagTxt.fontStyle = FontStyle.Bold;
            tagTxt.color = playable ? new Color(0.6f, 0.8f, 1.0f) : new Color(0.6f,0.4f,0.9f);
            tagTxt.alignment = TextAnchor.MiddleCenter;
            Fill(tagLbl.GetComponent<RectTransform>());

            if (levels[i].isDLC)
            {
                var badge = CanvasRect(root, "DLC_" + i,
                    levels[i].mapPos - new Vector2(960, 540) + new Vector2(44, 44),
                    new Vector2(52, 22));
                badge.AddComponent<Image>().color = dlcOwned
                    ? new Color(0.2f,0.4f,0.8f,0.9f)
                    : new Color(0.4f,0.2f,0.7f,0.95f);
                var bLbl = new GameObject("L"); bLbl.transform.SetParent(badge.transform, false);
                var bTxt = bLbl.AddComponent<Text>();
                bTxt.font = _font; bTxt.text = dlcOwned ? "DLC+" : "DLC";
                bTxt.fontSize = 12; bTxt.fontStyle = FontStyle.Bold;
                bTxt.color = Color.white; bTxt.alignment = TextAnchor.MiddleCenter;
                Fill(bLbl.GetComponent<RectTransform>());
            }

            if (playable || (levels[i].isDLC && !dlcOwned))
            {
                var btn = ring.AddComponent<Button>();
                btn.targetGraphic = ringImg;
                var col = btn.colors;
                col.highlightedColor = playable
                    ? new Color(0.5f, 0.7f, 1.0f, 1.0f)
                    : new Color(0.7f, 0.5f, 1.0f, 1.0f);
                col.pressedColor = playable
                    ? new Color(0.2f, 0.3f, 0.7f, 1.0f)
                    : new Color(0.3f, 0.1f, 0.6f, 1.0f);
                btn.colors = col;
                btn.onClick.AddListener(() => SelectLevel(idx));
            }
        }
    }

    // ?? Info / Lobby panel ????????????????????????????????????????????????????

    void BuildInfoPanel()
    {
        _infoPanel = new GameObject("InfoPanel");
        _infoPanel.transform.SetParent(_canvas.transform, false);
        var rt      = _infoPanel.AddComponent<RectTransform>();
        rt.anchorMin        = new Vector2(1f, 0.5f);
        rt.anchorMax        = new Vector2(1f, 0.5f);
        rt.pivot            = new Vector2(0.5f, 0.5f);
        rt.sizeDelta        = new Vector2(400f, 440f);
        rt.anchoredPosition = new Vector2(-216f, 0f);

        _infoPanel.AddComponent<Image>().color = new Color(0.03f, 0.06f, 0.12f, 0.95f);

        var accent = CanvasRect(_infoPanel, "Accent",
            new Vector2(-195f, 0f), new Vector2(6f, 420f));
        accent.AddComponent<Image>().color = new Color(0.3f, 0.5f, 1.0f);

        PanelLabel("LevelName", "", 28, FontStyle.Bold, Color.white,
            new Vector2(-184f, 178f), new Vector2(368f, 52f), TextAnchor.MiddleLeft);

        PanelLabel("DiffLabel", "DIFFICULTY", 14, FontStyle.Normal,
            new Color(0.5f, 0.6f, 0.9f),
            new Vector2(-184f, 118f), new Vector2(368f, 24f), TextAnchor.MiddleLeft);

        PanelLabel("Stars", "", 22, FontStyle.Bold, new Color(1f, 0.85f, 0.2f),
            new Vector2(-184f, 90f), new Vector2(368f, 32f), TextAnchor.MiddleLeft);

        PanelLabel("Desc", "", 17, FontStyle.Normal, new Color(0.65f, 0.78f, 1.0f),
            new Vector2(-184f, 48f), new Vector2(368f, 96f), TextAnchor.UpperLeft);

        // Status label (shows lobby state feedback)
        // HOST button
        var hostGO  = CanvasRect(_infoPanel, "HostBtn",
            new Vector2(0f, -112f), new Vector2(360f, 54f));
        var hostImg = hostGO.AddComponent<Image>();
        hostImg.color = new Color(0.1f, 0.3f, 0.7f);
        var hostBtn = hostGO.AddComponent<Button>(); hostBtn.targetGraphic = hostImg;
        var hc = hostBtn.colors;
        hc.highlightedColor = new Color(0.2f, 0.45f, 0.9f);
        hc.pressedColor     = new Color(0.05f, 0.2f, 0.5f);
        hostBtn.colors = hc;
        hostBtn.onClick.AddListener(OnHostClicked);
        AddLabel(hostGO, "HOST GAME  (A)", 24);

        // JOIN button
        var joinGO  = CanvasRect(_infoPanel, "JoinBtn",
            new Vector2(0f, -176f), new Vector2(360f, 54f));
        var joinImg = joinGO.AddComponent<Image>();
        joinImg.color = new Color(0.1f, 0.4f, 0.2f);
        var joinBtn = joinGO.AddComponent<Button>(); joinBtn.targetGraphic = joinImg;
        var jc = joinBtn.colors;
        jc.highlightedColor = new Color(0.2f, 0.6f, 0.3f);
        jc.pressedColor     = new Color(0.05f, 0.25f, 0.1f);
        joinBtn.colors = jc;
        joinBtn.onClick.AddListener(OnJoinClicked);
        AddLabel(joinGO, "JOIN VIA STEAM  (X)", 22);

        _infoPanel.SetActive(false);
    }

    void AddLabel(GameObject parent, string text, int size)
    {
        var lGO  = new GameObject("L"); lGO.transform.SetParent(parent.transform, false);
        var lTxt = lGO.AddComponent<Text>();
        lTxt.font = _font; lTxt.text = text; lTxt.fontSize = size;
        lTxt.fontStyle = FontStyle.Bold; lTxt.color = Color.white;
        lTxt.alignment = TextAnchor.MiddleCenter;
        Fill(lGO.GetComponent<RectTransform>());
    }

    // ?? Top bar ???????????????????????????????????????????????????????????????

    void BuildTopBar()
    {
        var bar = new GameObject("TopBar");
        bar.transform.SetParent(_canvas.transform, false);
        var rt = bar.AddComponent<RectTransform>();
        rt.anchorMin = new Vector2(0,1); rt.anchorMax = new Vector2(1,1);
        rt.pivot     = new Vector2(0.5f,1);
        rt.anchoredPosition = Vector2.zero; rt.sizeDelta = new Vector2(0,70);
        bar.AddComponent<Image>().color = new Color(0,0,0,0.7f);

        var titleGO = new GameObject("Title"); titleGO.transform.SetParent(bar.transform, false);
        var title   = titleGO.AddComponent<Text>();
        title.font  = _font; title.text = "CO-OP LOBBY"; title.fontSize = 36;
        title.fontStyle = FontStyle.Bold; title.color = new Color(0.5f, 0.7f, 1.0f);
        title.alignment = TextAnchor.MiddleLeft;
        var trt = titleGO.GetComponent<RectTransform>();
        trt.anchorMin = Vector2.zero; trt.anchorMax = Vector2.one;
        trt.offsetMin = new Vector2(24,0); trt.offsetMax = new Vector2(-220,0);

        var coordGO = new GameObject("Coord"); coordGO.transform.SetParent(bar.transform, false);
        var coord   = coordGO.AddComponent<Text>();
        coord.font  = _font; coord.text = "2-PLAYER  |  DOUBLE DIFFICULTY";
        coord.fontSize = 15; coord.color = new Color(0.4f, 0.5f, 0.8f, 0.8f);
        coord.alignment = TextAnchor.MiddleRight;
        var crt = coordGO.GetComponent<RectTransform>();
        crt.anchorMin = Vector2.zero; crt.anchorMax = Vector2.one;
        crt.offsetMin = new Vector2(0,0); crt.offsetMax = new Vector2(-24,0);

        // Back to menu button
        var mGO  = CanvasRect(_canvas.gameObject, "MenuBtn",
            new Vector2(-820f, -100f), new Vector2(160f, 50f),
            new Vector2(0.5f,1f), new Vector2(0.5f,1f), new Vector2(0.5f,1f));
        var mImg = mGO.AddComponent<Image>(); mImg.color = new Color(0.18f,0.18f,0.18f,0.9f);
        var mBtn = mGO.AddComponent<Button>(); mBtn.targetGraphic = mImg;
        mBtn.onClick.AddListener(BackToMenu);
        var mLbl = new GameObject("L"); mLbl.transform.SetParent(mGO.transform, false);
        var mTxt = mLbl.AddComponent<Text>();
        mTxt.font = _font; mTxt.text = "< MENU (B)"; mTxt.fontSize = 20;
        mTxt.fontStyle = FontStyle.Bold; mTxt.color = Color.white;
        mTxt.alignment = TextAnchor.MiddleCenter;
        Fill(mLbl.GetComponent<RectTransform>());

        // Credits button: your credits scene if one is named, otherwise rolled over this screen
        ScrollingCredits.CustomScene = creditsSceneName;
        var cGO  = CanvasRect(_canvas.gameObject, "CreditsBtn",
            new Vector2(-820f, -160f), new Vector2(160f, 50f),
            new Vector2(0.5f,1f), new Vector2(0.5f,1f), new Vector2(0.5f,1f));
        var cImg = cGO.AddComponent<Image>(); cImg.color = new Color(0.18f,0.18f,0.18f,0.9f);
        var cBtn = cGO.AddComponent<Button>(); cBtn.targetGraphic = cImg;
        cBtn.onClick.AddListener(() => ScrollingCredits.Play(SceneManager.GetActiveScene().name));
        var cLbl = new GameObject("L"); cLbl.transform.SetParent(cGO.transform, false);
        var cTxt = cLbl.AddComponent<Text>();
        cTxt.font = _font; cTxt.text = "CREDITS"; cTxt.fontSize = 20;
        cTxt.fontStyle = FontStyle.Bold; cTxt.color = Color.white;
        cTxt.alignment = TextAnchor.MiddleCenter;
        Fill(cLbl.GetComponent<RectTransform>());
    }

    // Leaving for the menu ends the session: a host closes their lobby (which also drops
    // the joined player), a joined player just leaves it.
    void BackToMenu()
    {
        if (NetworkManager.singleton != null)
        {
            if (NetworkServer.active)          NetworkManager.singleton.StopHost();
            else if (NetworkClient.active)     NetworkManager.singleton.StopClient();
        }
        SceneManager.LoadScene(menuSceneName);
    }

    // ?? Interaction ???????????????????????????????????????????????????????????

    void SelectLevel(int index)
    {
        _selectedLevel = index;
        _pulseTarget   = _nodeRings[index].transform;
        _pulseT        = 0f;

        for (int i = 0; i < _nodeRings.Length; i++)
            if (_nodeRings[i] != null)
                _nodeRings[i].color = i == index
                    ? new Color(0.5f, 0.7f, 1.0f, 1.0f)
                    : new Color(0.2f, 0.35f, 0.7f, 0.6f);

        var  lvl  = levels[index];
        bool owned = DLCOwned(lvl);

        string descStr = lvl.description;
        if (lvl.isDLC && !owned)
            descStr += "\\n\\nDLC CONTENT\\nPrice: " + lvl.dlcPrice + "\\nPurchase on Steam to play.";
        else
            descStr += "\\n\\n2x zombies per wave.";

        SetPanelText("LevelName", lvl.displayName);
        SetPanelText("Stars",     Stars(lvl.difficulty));
        SetPanelText("Desc",      descStr);

        // Swap HOST/JOIN buttons for DLC-locked nodes
        var hostGO = _infoPanel.transform.Find("HostBtn");
        var joinGO = _infoPanel.transform.Find("JoinBtn");
        if (hostGO != null) hostGO.gameObject.SetActive(owned);
        if (joinGO != null) joinGO.gameObject.SetActive(owned);

        if (_statusText != null)
            _statusText.text = owned ? "Select HOST or JOIN" : "Purchase DLC to play";

        _infoPanel.SetActive(true);
    }

    // ?? Lobby bar (always-visible bottom strip) ???????????????????????????????

    void BuildLobbyBar()
    {
        _lobbyBar = new GameObject("LobbyBar");
        _lobbyBar.transform.SetParent(_canvas.transform, false);
        var rt = _lobbyBar.AddComponent<RectTransform>();
        rt.anchorMin = new Vector2(0, 0); rt.anchorMax = new Vector2(1, 0);
        rt.pivot     = new Vector2(0.5f, 0);
        rt.anchoredPosition = Vector2.zero;
        rt.sizeDelta = new Vector2(0, 72);
        _lobbyBar.AddComponent<Image>().color = new Color(0, 0, 0, 0.75f);

        // Status text ? left side
        var statusGO = new GameObject("LobbyStatus"); statusGO.transform.SetParent(_lobbyBar.transform, false);
        _statusText  = statusGO.AddComponent<Text>();
        _statusText.font = _font; _statusText.fontSize = 20;
        _statusText.color = new Color(0.5f, 1f, 0.5f);
        _statusText.alignment = TextAnchor.MiddleLeft;
        _statusText.text = "Pick a zone then HOST or JOIN";
        var srt = statusGO.GetComponent<RectTransform>();
        srt.anchorMin = Vector2.zero; srt.anchorMax = new Vector2(0.65f, 1f);
        srt.offsetMin = new Vector2(24, 0); srt.offsetMax = Vector2.zero;

        // START button ? right side, hidden until P2 connects
        _startBtnGO = new GameObject("StartBtn"); _startBtnGO.transform.SetParent(_lobbyBar.transform, false);
        var startImg = _startBtnGO.AddComponent<Image>(); startImg.color = new Color(0.7f, 0.4f, 0f);
        var startBtn = _startBtnGO.AddComponent<Button>(); startBtn.targetGraphic = startImg;
        var sc = startBtn.colors;
        sc.highlightedColor = new Color(1f, 0.6f, 0.1f);
        sc.pressedColor     = new Color(0.4f, 0.2f, 0f);
        startBtn.colors = sc;
        startBtn.onClick.AddListener(OnStartClicked);
        var startRT = _startBtnGO.GetComponent<RectTransform>();
        startRT.anchorMin = new Vector2(1f, 0.5f); startRT.anchorMax = new Vector2(1f, 0.5f);
        startRT.pivot = new Vector2(1f, 0.5f);
        startRT.anchoredPosition = new Vector2(-16f, 0f);
        startRT.sizeDelta = new Vector2(240f, 52f);
        AddLabel(_startBtnGO, "?  START GAME  (A)", 22);
        _startBtnGO.SetActive(false);

        // INVITE FRIEND button ? visible once the host has a lobby
        _inviteBtnGO = new GameObject("InviteBtn"); _inviteBtnGO.transform.SetParent(_lobbyBar.transform, false);
        var invImg2 = _inviteBtnGO.AddComponent<Image>(); invImg2.color = new Color(0.1f, 0.3f, 0.7f);
        var invBtn2 = _inviteBtnGO.AddComponent<Button>(); invBtn2.targetGraphic = invImg2;
        var ic = invBtn2.colors;
        ic.highlightedColor = new Color(0.2f, 0.5f, 0.9f);
        ic.pressedColor     = new Color(0.05f, 0.15f, 0.45f);
        invBtn2.colors = ic;
        invBtn2.onClick.AddListener(OnInviteClicked);
        var invRT2 = _inviteBtnGO.GetComponent<RectTransform>();
        invRT2.anchorMin = new Vector2(1f, 0.5f); invRT2.anchorMax = new Vector2(1f, 0.5f);
        invRT2.pivot = new Vector2(1f, 0.5f);
        invRT2.anchoredPosition = new Vector2(-272f, 0f);  // left of START button
        invRT2.sizeDelta = new Vector2(220f, 52f);
        AddLabel(_inviteBtnGO, "+ INVITE  (Y)", 20);
        _inviteBtnGO.SetActive(false);

        // IP input row (fallback for no-Steam join)
        _ipRow = new GameObject("IpRow"); _ipRow.transform.SetParent(_lobbyBar.transform, false);
        _ipRow.AddComponent<Image>().color = new Color(0.05f, 0.1f, 0.05f, 0.9f);
        var ipRowRT = _ipRow.GetComponent<RectTransform>();
        ipRowRT.anchorMin = new Vector2(0.65f, 0.1f); ipRowRT.anchorMax = new Vector2(0.98f, 0.9f);
        ipRowRT.offsetMin = ipRowRT.offsetMax = Vector2.zero;

        var ipGO = new GameObject("IpInput"); ipGO.transform.SetParent(_ipRow.transform, false);
        var ipRT = ipGO.AddComponent<RectTransform>();
        ipRT.anchorMin = new Vector2(0,0); ipRT.anchorMax = new Vector2(0.72f,1);
        ipRT.offsetMin = new Vector2(6,4); ipRT.offsetMax = new Vector2(-4,-4);
        var ipBg = ipGO.AddComponent<Image>(); ipBg.color = new Color(0.1f,0.15f,0.1f);
        _ipInput = ipGO.AddComponent<InputField>();
        _ipInput.targetGraphic = ipBg;
        _ipInput.text = "127.0.0.1";
        var ipTextGO = new GameObject("Text"); ipTextGO.transform.SetParent(ipGO.transform, false);
        var ipText   = ipTextGO.AddComponent<Text>();
        ipText.font  = _font; ipText.fontSize = 18; ipText.color = Color.white;
        ipText.alignment = TextAnchor.MiddleLeft;
        Fill(ipTextGO.GetComponent<RectTransform>());
        _ipInput.textComponent = ipText;

        var connGO  = CanvasRect(_ipRow, "ConnBtn", Vector2.zero, new Vector2(80f, 36f),
            new Vector2(1f,0.5f), new Vector2(1f,0.5f), new Vector2(1f,0.5f));
        connGO.GetComponent<RectTransform>().anchoredPosition = new Vector2(-6f, 0f);
        var connImg = connGO.AddComponent<Image>(); connImg.color = new Color(0.1f,0.5f,0.2f);
        _connectBtn = connGO.AddComponent<Button>(); _connectBtn.targetGraphic = connImg;
        _connectBtn.onClick.AddListener(OnConnectClicked);
        AddLabel(connGO, "GO", 20);
        _ipRow.SetActive(false);

        // Controller hints, always on screen so players can see the lobby works with a pad
        var hintGO = new GameObject("ControllerHints"); hintGO.transform.SetParent(_canvas.transform, false);
        var hintBg = hintGO.AddComponent<Image>(); hintBg.color = new Color(0f, 0f, 0f, 0.55f);
        hintBg.raycastTarget = false;
        var hrt = hintGO.GetComponent<RectTransform>();
        hrt.anchorMin = new Vector2(0.5f, 0f); hrt.anchorMax = new Vector2(0.5f, 0f);
        hrt.pivot = new Vector2(0.5f, 0f);
        hrt.anchoredPosition = new Vector2(0f, 84f);   // just above the lobby bar
        hrt.sizeDelta = new Vector2(1100f, 40f);
        var hintTextGO = new GameObject("Text"); hintTextGO.transform.SetParent(hintGO.transform, false);
        var hintText = hintTextGO.AddComponent<Text>();
        hintText.font = _font; hintText.fontSize = 20; hintText.fontStyle = FontStyle.Bold;
        hintText.color = new Color(1f, 0.85f, 0.3f);
        hintText.alignment = TextAnchor.MiddleCenter;
        hintText.raycastTarget = false;
        hintText.text = "CONTROLLER:   ? ?  Choose zone     A  Host / Start     X  Join     Y  Invite     B  Back"
      ;
        Fill(hintTextGO.GetComponent<RectTransform>());
    }

    void BuildWaitingOverlay()
    {
        _waitingOverlay = new GameObject("WaitingOverlay");
        _waitingOverlay.transform.SetParent(_canvas.transform, false);
        var rt = _waitingOverlay.AddComponent<RectTransform>();
        rt.anchorMin = new Vector2(0f, 0f); rt.anchorMax = Vector2.one;
        rt.offsetMin = new Vector2(0f, 72f); rt.offsetMax = Vector2.zero; // leave lobby bar exposed
        _waitingOverlay.AddComponent<Image>().color = new Color(0f, 0f, 0f, 0.72f);

        // Big centred label
        var textGO = new GameObject("WaitText"); textGO.transform.SetParent(_waitingOverlay.transform, false);
        var txt = textGO.AddComponent<Text>();
        txt.font      = _font;
        txt.text      = "WAITING FOR PLAYER TO JOIN";
        txt.fontSize  = 72;
        txt.fontStyle = FontStyle.Bold;
        txt.color     = Color.white;
        txt.alignment = TextAnchor.MiddleCenter;
        txt.horizontalOverflow = HorizontalWrapMode.Wrap;
        var trt = textGO.GetComponent<RectTransform>();
        trt.anchorMin = new Vector2(0.1f, 0.4f); trt.anchorMax = new Vector2(0.9f, 0.7f);
        trt.offsetMin = trt.offsetMax = Vector2.zero;

        // Sub-label hint
        var subGO  = new GameObject("SubText"); subGO.transform.SetParent(_waitingOverlay.transform, false);
        var sub    = subGO.AddComponent<Text>();
        sub.font      = _font;
        sub.text      = "Invite a friend via Steam  ·  Y / + INVITE FRIEND";
        sub.fontSize  = 26;
        sub.color     = new Color(0.6f, 0.75f, 1f, 0.9f);
        sub.alignment = TextAnchor.MiddleCenter;
        sub.horizontalOverflow = HorizontalWrapMode.Wrap;
        var srt = subGO.GetComponent<RectTransform>();
        srt.anchorMin = new Vector2(0.1f, 0.3f); srt.anchorMax = new Vector2(0.9f, 0.42f);
        srt.offsetMin = srt.offsetMax = Vector2.zero;

        _waitingOverlay.SetActive(false);
    }

    void OnHostClicked()
    {
        if (_selectedLevel < 0) { SetStatus("Pick a zone first."); return; }
        var lvl = levels[_selectedLevel];
        if (lvl.isDLC && !DLCOwned(lvl)) { OpenSteamStore(lvl.dlcAppId); return; }
        if (NetworkServer.active || NetworkClient.isConnected)
        {
            SetStatus("Already connected ? stop first.");
            return;
        }

        if (ShooterNetworkManager.singleton != null)
            ShooterNetworkManager.singleton.pendingScene = lvl.sceneName;

        // FizzySteamworks: creates a Steam lobby, StartHost() is called inside OnLobbyCreated
        ShooterNetworkManager.singleton?.HostLobby();
        SetStatus("Creating Steam lobby...");
        _ipRow?.SetActive(false);

        SetStatus("Hosting ? waiting for Player 2...");
        if (_waitingOverlay != null) { _waitingPulse = 0f; _waitingOverlay.SetActive(true); }
    }

    void CancelHost()
    {
        if (ShooterNetworkManager.singleton != null) ShooterNetworkManager.singleton.CancelHost();
        else if (NetworkServer.active) NetworkManager.singleton?.StopHost();
        if (_waitingOverlay != null) _waitingOverlay.SetActive(false);
        if (_inviteBtnGO   != null) _inviteBtnGO.SetActive(false);
        _activeLobbyId = 0;
        SetStatus("Hosting cancelled.");
    }

    void OnJoinClicked()
    {
        if (NetworkServer.active || NetworkClient.isConnected)
        {
            SetStatus("Already connected.");
            return;
        }
        // Open Steam overlay ? player accepts an invite from the host's lobby
        // OnJoinRequested callback in ShooterNetworkManager handles the rest
#if !DISABLESTEAMWORKS
        if (SteamManager.Initialized)
        {
            Steamworks.SteamFriends.ActivateGameOverlay("Friends");
            SetStatus("Accept your friend's invite in Steam.");
            return;
        }
#endif
        // Fallback: show IP input if Steam not available
        _ipRow?.SetActive(true);
        SetStatus("Enter host IP and press GO");
    }

    void OnConnectClicked()
    {
        if (_ipInput == null) return;
        string ip = _ipInput.text.Trim();
        if (string.IsNullOrEmpty(ip)) ip = "127.0.0.1";
        NetworkManager.singleton.networkAddress = ip;
        NetworkManager.singleton.StartClient();
        SetStatus("Connecting to " + ip + "...");
        if (_connectBtn != null) _connectBtn.interactable = false;
    }

    void OnStartClicked()
    {
        if (_selectedLevel < 0) return;
        ShooterNetworkManager.singleton?.StartMatch(levels[_selectedLevel].sceneName);
    }

    private ulong _activeLobbyId;

    void OnInviteClicked()
    {
        if (_activeLobbyId == 0)
        {
            SetStatus("Host a game first before inviting.");
            return;
        }
        // Opens Steam's own invite overlay ? works even if not friends yet
        Steamworks.SteamFriends.ActivateGameOverlayInviteDialog(
            new Steamworks.CSteamID(_activeLobbyId));
    }

    // Called by ShooterNetworkManager after lobby is created
    public void OnLobbyCreated(ulong lobbyId)
    {
        _activeLobbyId = lobbyId;
        SetStatus("Lobby open ? click + INVITE FRIEND to invite via Steam.");
        RefreshStartButton(false);
        if (_inviteBtnGO != null) _inviteBtnGO.SetActive(true);
    }


    public void OnLobbyError(string msg)
    {
        SetStatus("Error: " + msg);
        if (_waitingOverlay != null) _waitingOverlay.SetActive(false);
    }

    void SetPanelText(string childName, string value)
    {
        var t = _infoPanel.transform.Find(childName);
        if (t != null) t.GetComponent<Text>().text = value;
    }

    // ?? Helpers ???????????????????????????????????????????????????????????????

    bool DLCOwned(LevelEntry lvl)
    {
        if (!lvl.isDLC) return true;
#if UNITY_EDITOR
        if (forceDLCLocked) return false;
#endif
        if (lvl.dlcAppId == 0) return false;
#if !DISABLESTEAMWORKS
        if (SteamManager.Initialized)
            return Steamworks.SteamApps.BIsDlcInstalled(new Steamworks.AppId_t(lvl.dlcAppId));
#endif
        return false;
    }

    static void OpenSteamStore(uint appId)
    {
#if !DISABLESTEAMWORKS
        if (SteamManager.Initialized)
            Steamworks.SteamFriends.ActivateGameOverlayToStore(
                new Steamworks.AppId_t(appId),
                Steamworks.EOverlayToStoreFlag.k_EOverlayToStoreFlag_AddToCartAndShow);
#endif
    }

    static string Stars(int difficulty)
    {
        string s = "";
        for (int i = 1; i <= 5; i++) s += i <= difficulty ? "* " : "- ";
        return s.TrimEnd();
    }

    Text PanelLabel(string childName, string text, int size, FontStyle style, Color color,
        Vector2 topLeft, Vector2 sizeDelta, TextAnchor align)
    {
        var go  = CanvasRect(_infoPanel, childName,
            topLeft + new Vector2(sizeDelta.x * 0.5f, -sizeDelta.y * 0.5f),
            sizeDelta);
        var txt = go.AddComponent<Text>();
        txt.font = _font; txt.text = text; txt.fontSize = size;
        txt.fontStyle = style; txt.color = color; txt.alignment = align;
        return txt;
    }

    static GameObject Stretch(GameObject parent, string name)
    {
        var go = new GameObject(name); go.transform.SetParent(parent.transform, false);
        var rt = go.AddComponent<RectTransform>();
        rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
        rt.offsetMin = rt.offsetMax = Vector2.zero;
        return go;
    }

    static GameObject Pivot(GameObject parent, string name, Vector2 pivot, Vector2 size)
    {
        var go = new GameObject(name); go.transform.SetParent(parent.transform, false);
        var rt = go.AddComponent<RectTransform>();
        rt.anchorMin = pivot; rt.anchorMax = pivot; rt.pivot = new Vector2(0.5f,0.5f);
        rt.anchoredPosition = Vector2.zero; rt.sizeDelta = size;
        return go;
    }

    static GameObject CanvasRect(GameObject parent, string name,
        Vector2 anchoredPos, Vector2 sizeDelta,
        Vector2 anchorMin, Vector2 anchorMax, Vector2 pivot)
    {
        var go = new GameObject(name); go.transform.SetParent(parent.transform, false);
        var rt = go.AddComponent<RectTransform>();
        rt.anchorMin = anchorMin; rt.anchorMax = anchorMax; rt.pivot = pivot;
        rt.anchoredPosition = anchoredPos; rt.sizeDelta = sizeDelta;
        return go;
    }

    static GameObject CanvasRect(GameObject parent, string name,
        Vector2 anchoredPos, Vector2 sizeDelta)
    {
        return CanvasRect(parent, name, anchoredPos, sizeDelta,
            new Vector2(0.5f,0.5f), new Vector2(0.5f,0.5f), new Vector2(0.5f,0.5f));
    }

    static void Fill(RectTransform rt)
    {
        rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
        rt.offsetMin = rt.offsetMax = Vector2.zero;
    }

    static Sprite MakeCircleSprite(int size)
    {
        var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
        tex.filterMode = FilterMode.Bilinear;
        float r = size * 0.5f;
        for (int y = 0; y < size; y++)
        for (int x = 0; x < size; x++)
        {
            float dx = x - r + 0.5f, dy = y - r + 0.5f;
            float d  = Mathf.Sqrt(dx * dx + dy * dy);
            float a  = Mathf.Clamp01((r - d) * 2f);
            tex.SetPixel(x, y, new Color(1,1,1,a));
        }
        tex.Apply();
        return Sprite.Create(tex, new Rect(0,0,size,size), Vector2.one * 0.5f);
    }
}
#endif`,
      },
      {
        id: "Scripts__MapSceneController",
        path: "Scripts\\MapSceneController.cs",
        name: "MapSceneController.cs",
        description: `Procedural solo world-map screen. Builds zone-node UI from a list of level definitions, applies lock/beaten/DLC states from LevelProgress, handles controller navigation, and gates the intro scene on first run.`,
        code: `using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

/// <summary>
/// World map / level-select screen.
/// Drop onto an empty GameObject in the Map scene.
/// Assign your satellite/terrain texture to BackgroundSprite in the Inspector,
/// or leave it null for the generated terrain look.
/// </summary>
public class MapSceneController : MonoBehaviour
{
    [Header("Scene Names")]
    public string menuSceneName = "Menu";

    [Header("Dev")]
    public bool forceDLCLocked = false;

    [Header("Levels  (match your Build Settings scene names)")]
    public LevelEntry[] levels = new LevelEntry[]
    {
        new LevelEntry { displayName = "ZONE ALPHA",   sceneName = "Game",  description = "Suburban outskirts.\\nFi
      rst contact with the horde.",   difficulty = 1, mapPos = new Vector2(320,  380), isDLC = false },
        new LevelEntry { displayName = "ZONE BRAVO",   sceneName = "Game2", description = "Military district.\\nHea
      vy resistance expected.",       difficulty = 3, mapPos = new Vector2(960,  540), isDLC = true, dlcAppId = 5582720,
       dlcPrice = "$0.99" },
        new LevelEntry { displayName = "ZONE CHARLIE", sceneName = "Game3", description = "Military complex.\\nElit
      e undead forces. UFO activity.", difficulty = 5, mapPos = new Vector2(1560, 320), isDLC = true, dlcAppId = 5582730
      , dlcPrice = "$0.99" },
    };

    [Header("Opening scene")]
    [Tooltip("Scene with an IntroCutscene in it. Played once, the first time Zone Alpha is deployed. Leave empty f
      or none.")]
    public string introSceneName = "";

    [Header("Credits scene")]
    [Tooltip("Scene with a ScrollingCredits in it. Played after first beating Zone Charlie, and from the CREDITS b
      utton here. Leave empty to roll the credits over the current scene.")]
    public string creditsSceneName = "";

    [Header("Background (optional ? assign a satellite texture)")]
    public Sprite backgroundSprite;

    // ?? Runtime state ?????????????????????????????????????????????????????????
    private Canvas     _canvas;
    private Font       _font;
    private GameObject _infoPanel;
    private int        _selectedLevel = -1;

    private Image[]    _nodeRings;
    private Transform  _pulseTarget;
    private float      _pulseT;

    private Sprite     _circleSprite;

    private Button   _deployButton;
    private Button   _firstNodeButton;
    private Button[] _nodeButtons;
    private Button   _menuButton;
    private bool     _controllerDetected;
    private float    _navCooldown;

    void Start()
    {
        _font         = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        _circleSprite = MakeCircleSprite(128);

        BuildCamera();
        BuildCanvas();
        BuildBackground();
        BuildPaths();
        BuildNodes();
        BuildInfoPanel();
        BuildTopBar();
        WireNavigation();

        // Seed controller state from connected joystick so frame-1 Update() doesn't clear the selection
        _controllerDetected = System.Array.Exists(Input.GetJoystickNames(), n => !string.IsNullOrEmpty(n));

        // Give controllers an initial focus on the first playable node
        if (_firstNodeButton != null)
            UnityEngine.EventSystems.EventSystem.current.SetSelectedGameObject(_firstNodeButton.gameObject);

        // With a controller plugged in, start with the first zone selected (A then deploys it)
        if (_controllerDetected && _nodeButtons != null)
        {
            for (int i = 0; i < _nodeButtons.Length; i++)
                if (_nodeButtons[i] != null) { SelectLevel(i); break; }
        }
    }

    private GameObject _lastSelected;

    void Update()
    {
        if (ScrollingCredits.Playing) return;   // credits are drawn over this screen

        if (_pulseTarget != null)
        {
            _pulseT += Time.deltaTime * 2.5f;
            float s = 1f + Mathf.Sin(_pulseT) * 0.08f;
            _pulseTarget.localScale = Vector3.one * s;
        }

        // LB / RB (bumpers) cycle through zone nodes
        if (Input.GetKeyDown(KeyCode.JoystickButton4) || Input.GetKeyDown(KeyCode.JoystickButton5))
        {
            int dir = Input.GetKeyDown(KeyCode.JoystickButton5) ? 1 : -1;
            // Find the index of the currently selected node (or start from -1)
            int cur = -1;
            var esNow = UnityEngine.EventSystems.EventSystem.current;
            for (int i = 0; i < _nodeButtons.Length; i++)
                if (_nodeButtons[i] != null && esNow?.currentSelectedGameObject == _nodeButtons[i].gameObject)
                { cur = i; break; }
            // If deploy button or nothing is selected, snap to nearest node first
            if (cur < 0) cur = _selectedLevel >= 0 ? _selectedLevel : 0;
            int next = (cur + dir + _nodeButtons.Length) % _nodeButtons.Length;
            // Skip null slots
            for (int s = 0; s < _nodeButtons.Length; s++)
            {
                if (_nodeButtons[next] != null) break;
                next = (next + dir + _nodeButtons.Length) % _nodeButtons.Length;
            }
            if (_nodeButtons[next] != null)
            {
                esNow?.SetSelectedGameObject(_nodeButtons[next].gameObject);
                SelectLevel(next);
            }
        }

        // B button: close info panel ? back to nodes; or go to main menu
        if (Input.GetKeyDown(KeyCode.JoystickButton1))
        {
            if (_infoPanel != null && _infoPanel.activeSelf)
            {
                _infoPanel.SetActive(false);
                // Return to the node that was selected, not always the first
                Button returnBtn = (_selectedLevel >= 0 && _selectedLevel < _nodeButtons.Length && _nodeButtons[_s
      electedLevel] != null)
                    ? _nodeButtons[_selectedLevel] : _firstNodeButton;
                _selectedLevel = -1;
                if (returnBtn != null)
                {
                    // Set _lastSelected so the restore path in Update() re-applies it
                    // even if Unity clears selection when the panel deactivates
                    _lastSelected = returnBtn.gameObject;
                    UnityEngine.EventSystems.EventSystem.current.SetSelectedGameObject(returnBtn.gameObject);
                }
            }
            else
            {
                SceneManager.LoadScene(menuSceneName);
            }
            return;
        }

        // Detect controller: prefer PlayerInput if present, otherwise check raw joystick input
        bool usingController;
        if (PlayerInput.Instance != null)
        {
            usingController = PlayerInput.Instance.IsUsingController;
        }
        else
        {
            bool anyAxis = Mathf.Abs(Input.GetAxisRaw("Horizontal")) > 0.2f
                        || Mathf.Abs(Input.GetAxisRaw("Vertical"))   > 0.2f
                        || DpadH() != 0f || DpadV() != 0f;
            bool anyBtn = false;
            for (int i = 0; i <= 9; i++)
                if (Input.GetKey((KeyCode)(KeyCode.JoystickButton0 + i))) { anyBtn = true; break; }
            if (anyAxis || anyBtn) _controllerDetected = true;
            if (Mathf.Abs(Input.GetAxisRaw("Mouse X")) > 0.01f ||
                Mathf.Abs(Input.GetAxisRaw("Mouse Y")) > 0.01f)
                _controllerDetected = false;
            usingController = _controllerDetected;
        }

        var es = UnityEngine.EventSystems.EventSystem.current;
        var current = es?.currentSelectedGameObject;
        if (!usingController)
        {
            // Clear highlight while using mouse
            if (current != null)
            {
                _lastSelected = current.gameObject;
                es.SetSelectedGameObject(null);
            }
        }
        else
        {
            // Controller active ? restore or default to first node
            if (current != null)
            {
                _lastSelected = current.gameObject;
            }
            else
            {
                GameObject restore = _lastSelected != null ? _lastSelected
                    : _infoPanel != null && _infoPanel.activeSelf && _deployButton != null ? _deployButton.gameObj
      ect
                    : _firstNodeButton != null ? _firstNodeButton.gameObject : null;
                if (restore != null)
                    es.SetSelectedGameObject(restore);
            }

            // Left stick / D-pad left-right: pick the previous / next zone, same as the co-op lobby
            _navCooldown -= Time.unscaledDeltaTime;
            float h  = Input.GetAxisRaw("Horizontal");
            float dx = DpadH();
            if (Mathf.Abs(dx) > 0.3f) h = dx;
            if (Mathf.Abs(h) < 0.5f) _navCooldown = 0f;       // letting go allows the next step at once
            else if (_navCooldown <= 0f)
            {
                _navCooldown = 0.3f;
                StepZone(h > 0f ? 1 : -1);
            }
        }
    }

    // Selects the next playable zone in a direction (stops at the ends) and opens its panel
    void StepZone(int dir)
    {
        if (_nodeButtons == null || _nodeButtons.Length == 0) return;
        int next = _selectedLevel >= 0 ? _selectedLevel : (dir > 0 ? -1 : _nodeButtons.Length);
        do { next += dir; }
        while (next >= 0 && next < _nodeButtons.Length && _nodeButtons[next] == null);
        if (next < 0 || next >= _nodeButtons.Length) return;
        SelectLevel(next);
    }

    // ?? Camera ????????????????????????????????????????????????????????????????

    void BuildCamera()
    {
        Camera cam = Camera.main;
        if (cam == null)
        {
            var go = new GameObject("MapCamera"); go.tag = "MainCamera";
            cam = go.AddComponent<Camera>();
        }
        cam.clearFlags      = CameraClearFlags.SolidColor;
        cam.backgroundColor = new Color(0.05f, 0.08f, 0.05f);
        cam.orthographic    = true;
        cam.transform.position = new Vector3(0, 0, -10);
    }

    // ?? Canvas + EventSystem ??????????????????????????????????????????????????

    void BuildCanvas()
    {
        var go  = new GameObject("MapCanvas");
        _canvas = go.AddComponent<Canvas>();
        _canvas.renderMode   = RenderMode.ScreenSpaceOverlay;
        _canvas.sortingOrder = 0;

        var scaler = go.AddComponent<CanvasScaler>();
        scaler.uiScaleMode         = CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1920, 1080);
        scaler.matchWidthOrHeight  = 0.5f;
        go.AddComponent<GraphicRaycaster>();

        if (FindFirstObjectByType<UnityEngine.EventSystems.EventSystem>() == null)
        {
            var esGO = new GameObject("EventSystem");
            esGO.AddComponent<UnityEngine.EventSystems.EventSystem>();
            esGO.AddComponent<UnityEngine.EventSystems.StandaloneInputModule>();
        }
    }

    // ?? Background ????????????????????????????????????????????????????????????

    void BuildBackground()
    {
        var bg    = Stretch(_canvas.gameObject, "Background");
        var bgImg = bg.AddComponent<Image>();
        bgImg.raycastTarget = false;

        if (backgroundSprite != null)
        {
            bgImg.sprite = backgroundSprite;
            bgImg.preserveAspect = false;
        }
        else
        {
            bgImg.color = new Color(0.08f, 0.12f, 0.07f);
        }

        // Terrain patches
        Color[] patches =
        {
            new Color(0.11f,0.17f,0.08f), new Color(0.07f,0.10f,0.06f),
            new Color(0.14f,0.18f,0.09f), new Color(0.10f,0.14f,0.07f),
            new Color(0.09f,0.13f,0.06f), new Color(0.13f,0.16f,0.08f),
            new Color(0.20f,0.22f,0.14f), new Color(0.17f,0.19f,0.12f),
            new Color(0.06f,0.09f,0.05f), new Color(0.05f,0.08f,0.04f),
        };
        var rng = new System.Random(42);
        for (int i = 0; i < 80; i++)
        {
            float px = (float)rng.NextDouble();
            float py = (float)rng.NextDouble();
            float w  = (float)(rng.NextDouble() * 0.18f + 0.04f);
            float h  = (float)(rng.NextDouble() * 0.14f + 0.03f);
            var patch = Pivot(bg, "P", new Vector2(px, py), new Vector2(w * 1920, h * 1080));
            var img   = patch.AddComponent<Image>();
            img.color = patches[rng.Next(patches.Length)];
            img.raycastTarget = false;
        }

        // Grid
        for (int c = 0; c <= 8; c++)
        {
            var ln = Pivot(bg, "GV", new Vector2(c / 8f, 0.5f), new Vector2(1, 1080));
            var i  = ln.AddComponent<Image>(); i.color = new Color(0.3f,0.5f,0.3f,0.12f); i.raycastTarget = false;
        }
        for (int r = 0; r <= 5; r++)
        {
            var ln = Pivot(bg, "GH", new Vector2(0.5f, r / 5f), new Vector2(1920, 1));
            var i  = ln.AddComponent<Image>(); i.color = new Color(0.3f,0.5f,0.3f,0.12f); i.raycastTarget = false;
        }
    }

    // ?? Paths ?????????????????????????????????????????????????????????????????

    void BuildPaths()
    {
        var root = new GameObject("Paths");
        root.transform.SetParent(_canvas.transform, false);

        for (int i = 0; i < levels.Length - 1; i++)
        {
            bool nextUnlocked = LevelProgress.IsUnlocked(i + 1);
            Color col = nextUnlocked
                ? new Color(0.6f, 0.9f, 0.4f, 0.7f)
                : new Color(0.4f, 0.4f, 0.4f, 0.4f);

            Vector2 from = levels[i].mapPos;
            Vector2 to   = levels[i + 1].mapPos;
            Vector2 dir  = (to - from).normalized;
            float   dist = Vector2.Distance(from, to);
            int     segs = Mathf.RoundToInt(dist / 28f);

            for (int s = 0; s < segs; s++)
            {
                Vector2 p0 = Vector2.Lerp(from, to, (s + 0.1f) / segs);
                Vector2 p1 = Vector2.Lerp(from, to, (s + 0.7f) / segs);
                var seg  = CanvasRect(root, "D",
                    (p0 + p1) * 0.5f - new Vector2(960, 540),
                    new Vector2(Vector2.Distance(p0, p1), 5f));
                seg.transform.localRotation = Quaternion.Euler(0, 0,
                    Mathf.Atan2(dir.y, dir.x) * Mathf.Rad2Deg);
                seg.AddComponent<Image>().color = col;
            }
        }
    }

    // ?? Nodes ?????????????????????????????????????????????????????????????????

    void BuildNodes()
    {
        _nodeRings   = new Image[levels.Length];
        _nodeButtons = new Button[levels.Length];
        var root     = new GameObject("Nodes");
        root.transform.SetParent(_canvas.transform, false);

        for (int i = 0; i < levels.Length; i++)
        {
            int  idx      = i;
            bool unlocked = LevelProgress.IsUnlocked(i);
            bool dlcOwned = DLCOwned(levels[i]);
            bool playable = unlocked && dlcOwned;

            // Outer ring (circle)
            var ring = CanvasRect(root, "Ring_" + i,
                levels[i].mapPos - new Vector2(960, 540),
                new Vector2(100, 100));
            var ringImg   = ring.AddComponent<Image>();
            ringImg.sprite = _circleSprite;
            ringImg.type   = Image.Type.Simple;
            ringImg.color  = LevelProgress.IsBeaten(i)
                ? new Color(0.9f, 0.75f, 0.1f, 1f)                 // gold  ? beaten
                : playable
                    ? new Color(0.4f, 0.9f, 0.4f, 0.9f)            // green ? ready
                    : levels[i].isDLC && !dlcOwned
                        ? new Color(0.5f, 0.3f, 0.8f, 0.95f)       // purple ? DLC
                        : new Color(0.35f, 0.35f, 0.35f, 0.8f);    // grey  ? locked
            _nodeRings[i] = ringImg;

            // Inner circle
            var inner = CanvasRect(ring, "Inner", Vector2.zero, new Vector2(76, 76));
            var innerImg   = inner.AddComponent<Image>();
            innerImg.sprite = _circleSprite;
            innerImg.color  = unlocked
                ? new Color(0.1f, 0.3f, 0.1f, 1f)
                : new Color(0.15f, 0.15f, 0.15f, 1f);

            bool beaten = LevelProgress.IsBeaten(i);
            int  best   = LevelProgress.BestScore(i);

            // Centre icon: + beaten, $ DLC, number otherwise
            string iconText  = beaten ? "+" : (levels[i].isDLC && !dlcOwned) ? "$" : (i + 1).ToString();
            int    iconSize  = beaten ? 44 : (levels[i].isDLC && !dlcOwned) ? 32 : 36;
            Color  iconColor = beaten
                ? new Color(0.9f,0.75f,0.1f)
                : (levels[i].isDLC && !dlcOwned)
                    ? new Color(0.9f,0.7f,1f)
                    : playable ? Color.white : new Color(0.4f,0.4f,0.4f);

            var numGO  = new GameObject("Num"); numGO.transform.SetParent(inner.transform, false);
            var numTxt = numGO.AddComponent<Text>();
            numTxt.font = _font; numTxt.text = iconText; numTxt.fontSize = iconSize;
            numTxt.fontStyle = FontStyle.Bold; numTxt.color = iconColor;
            numTxt.alignment = TextAnchor.MiddleCenter;
            Fill(numGO.GetComponent<RectTransform>());

            // Lock X on locked (non-DLC) nodes
            if (!unlocked && !(levels[i].isDLC && !dlcOwned))
            {
                var lockGO  = new GameObject("Lock"); lockGO.transform.SetParent(inner.transform, false);
                var lockTxt = lockGO.AddComponent<Text>();
                lockTxt.font = _font; lockTxt.text = "X"; lockTxt.fontSize = 30;
                lockTxt.fontStyle = FontStyle.Bold; lockTxt.color = new Color(0.5f,0.5f,0.5f);
                lockTxt.alignment = TextAnchor.MiddleCenter;
                Fill(lockGO.GetComponent<RectTransform>());
            }

            // Name tag
            var tag    = CanvasRect(root, "Tag_" + i,
                levels[i].mapPos - new Vector2(960, 540) + new Vector2(0, -66),
                new Vector2(240, 34));
            tag.AddComponent<Image>().color = new Color(0,0,0,0.6f);
            var tagLbl = new GameObject("T"); tagLbl.transform.SetParent(tag.transform, false);
            var tagTxt = tagLbl.AddComponent<Text>();
            tagTxt.font = _font; tagTxt.text = levels[i].displayName;
            tagTxt.fontSize = 18; tagTxt.fontStyle = FontStyle.Bold;
            tagTxt.color = beaten
                ? new Color(1f,0.9f,0.4f)
                : (levels[i].isDLC && !dlcOwned)
                    ? new Color(0.8f,0.6f,1f)
                    : playable ? new Color(0.8f,1f,0.8f) : new Color(0.4f,0.4f,0.4f);
            tagTxt.alignment = TextAnchor.MiddleCenter;
            Fill(tagLbl.GetComponent<RectTransform>());

            // DLC badge
            if (levels[i].isDLC)
            {
                var badge = CanvasRect(root, "DLC_" + i,
                    levels[i].mapPos - new Vector2(960, 540) + new Vector2(44, 44),
                    new Vector2(52, 22));
                badge.AddComponent<Image>().color = dlcOwned
                    ? new Color(0.3f,0.6f,0.3f,0.9f)
                    : new Color(0.4f,0.2f,0.7f,0.95f);
                var bLbl = new GameObject("L"); bLbl.transform.SetParent(badge.transform, false);
                var bTxt = bLbl.AddComponent<Text>();
                bTxt.font = _font; bTxt.text = dlcOwned ? "DLC+" : "DLC";
                bTxt.fontSize = 12; bTxt.fontStyle = FontStyle.Bold;
                bTxt.color = Color.white; bTxt.alignment = TextAnchor.MiddleCenter;
                Fill(bLbl.GetComponent<RectTransform>());
            }

            // Score badges below name tag
            int lastScore = LevelProgress.LastScore(i);
            float badgeY  = -100f;

            if (beaten && best > 0)
            {
                var bestTag = CanvasRect(root, "Best_" + i,
                    levels[i].mapPos - new Vector2(960, 540) + new Vector2(0, badgeY),
                    new Vector2(240, 26));
                bestTag.AddComponent<Image>().color = new Color(0.5f, 0.4f, 0f, 0.75f);
                var bLbl = new GameObject("B"); bLbl.transform.SetParent(bestTag.transform, false);
                var bTxt = bLbl.AddComponent<Text>();
                bTxt.font = _font; bTxt.text = "BEST  " + best.ToString("N0");
                bTxt.fontSize = 14; bTxt.fontStyle = FontStyle.Bold;
                bTxt.color = new Color(1f, 0.9f, 0.4f); bTxt.alignment = TextAnchor.MiddleCenter;
                Fill(bLbl.GetComponent<RectTransform>());
                badgeY -= 30f;
            }

            if (lastScore > 0)
            {
                var lastTag = CanvasRect(root, "Last_" + i,
                    levels[i].mapPos - new Vector2(960, 540) + new Vector2(0, badgeY),
                    new Vector2(240, 26));
                lastTag.AddComponent<Image>().color = new Color(0.1f, 0.2f, 0.3f, 0.8f);
                var lLbl = new GameObject("L"); lLbl.transform.SetParent(lastTag.transform, false);
                var lTxt = lLbl.AddComponent<Text>();
                lTxt.font = _font; lTxt.text = "LAST  " + lastScore.ToString("N0");
                lTxt.fontSize = 14; lTxt.fontStyle = FontStyle.Bold;
                lTxt.color = new Color(0.6f, 0.85f, 1f); lTxt.alignment = TextAnchor.MiddleCenter;
                Fill(lLbl.GetComponent<RectTransform>());
            }

            // Button on unlocked OR unowned-DLC nodes
            if (playable || (levels[i].isDLC && !dlcOwned))
            {
                var btn = ring.AddComponent<Button>();
                btn.targetGraphic = ringImg;
                var col = btn.colors;
                col.highlightedColor = playable
                    ? new Color(0.6f,1.0f,0.6f,1.0f)
                    : new Color(0.7f,0.5f,1.0f,1.0f);
                col.selectedColor  = new Color(1f, 0.95f, 0.3f, 1f); // bright yellow ? hard to miss
                col.pressedColor   = playable
                    ? new Color(0.2f,0.6f,0.2f,1.0f)
                    : new Color(0.3f,0.1f,0.6f,1.0f);
                col.colorMultiplier = 1.4f;
                btn.colors = col;
                btn.onClick.AddListener(() => SelectLevel(idx));
                _nodeButtons[i] = btn;
                if (_firstNodeButton == null) _firstNodeButton = btn;
            }
        }
    }

    // ?? Info panel ????????????????????????????????????????????????????????????

    void BuildInfoPanel()
    {
        // Panel: anchor at right-centre, pivot also at centre (0.5,0.5) so
        // children's local coords are simply measured from the panel centre.
        _infoPanel = new GameObject("InfoPanel");
        _infoPanel.transform.SetParent(_canvas.transform, false);
        var rt      = _infoPanel.AddComponent<RectTransform>();
        rt.anchorMin        = new Vector2(1f, 0.5f);
        rt.anchorMax        = new Vector2(1f, 0.5f);
        rt.pivot            = new Vector2(0.5f, 0.5f);
        rt.sizeDelta        = new Vector2(400f, 380f);
        // Centre panel 216px from right edge  ? right edge sits 16px from screen edge
        rt.anchoredPosition = new Vector2(-216f, 0f);

        _infoPanel.AddComponent<Image>().color = new Color(0.04f, 0.08f, 0.04f, 0.94f);

        // Left accent bar  (panel half-width = 200, so left edge = -200)
        var accent = CanvasRect(_infoPanel, "Accent",
            new Vector2(-195f, 0f), new Vector2(6f, 360f));
        accent.AddComponent<Image>().color = new Color(0.3f, 0.9f, 0.3f);

        // panel half-height = 190.  Top edge = +190 in local coords.

        // Level name
        PanelLabel("LevelName", "", 28, FontStyle.Bold, Color.white,
            new Vector2(14f, 158f), new Vector2(368f, 52f), TextAnchor.MiddleLeft);

        // Difficulty header
        PanelLabel("DiffLabel", "DIFFICULTY", 14, FontStyle.Normal,
            new Color(0.5f, 0.8f, 0.5f),
            new Vector2(14f, 98f), new Vector2(368f, 24f), TextAnchor.MiddleLeft);

        // Stars
        PanelLabel("Stars", "", 22, FontStyle.Bold, new Color(1f, 0.85f, 0.2f),
            new Vector2(14f, 70f), new Vector2(368f, 32f), TextAnchor.MiddleLeft);

        // Description
        PanelLabel("Desc", "", 17, FontStyle.Normal, new Color(0.75f, 0.9f, 0.75f),
            new Vector2(14f, 28f), new Vector2(368f, 140f), TextAnchor.UpperLeft);

        // Deploy button
        var deployGO  = CanvasRect(_infoPanel, "DeployBtn",
            new Vector2(0f, -152f), new Vector2(360f, 60f));
        var deployImg   = deployGO.AddComponent<Image>();
        deployImg.color = new Color(0.1f, 0.55f, 0.15f);
        _deployButton   = deployGO.AddComponent<Button>();
        _deployButton.targetGraphic = deployImg;
        var dc = _deployButton.colors;
        dc.highlightedColor  = new Color(0.2f, 0.75f, 0.25f);
        dc.selectedColor     = new Color(1f, 0.95f, 0.3f, 1f); // bright yellow
        dc.pressedColor      = new Color(0.05f, 0.35f, 0.1f);
        dc.colorMultiplier   = 1.4f;
        _deployButton.colors = dc;
        _deployButton.onClick.AddListener(DeploySelected);

        var dLbl  = new GameObject("L"); dLbl.transform.SetParent(deployGO.transform, false);
        var dTxt  = dLbl.AddComponent<Text>();
        dTxt.font = _font; dTxt.text = "DEPLOY"; dTxt.fontSize = 28;
        dTxt.fontStyle = FontStyle.Bold; dTxt.color = Color.white;
        dTxt.alignment = TextAnchor.MiddleCenter;
        Fill(dLbl.GetComponent<RectTransform>());

        _infoPanel.SetActive(false);
    }

    // Places a label whose top-left corner is at (cx, cy) in panel local space
    // (panel centre = 0,0 ; top = +155 ; left = -170)
    Text PanelLabel(string childName, string text, int size, FontStyle style, Color color,
        Vector2 topLeft, Vector2 sizeDelta, TextAnchor align)
    {
        // topLeft.x is distance from the panel's left edge (panel half-width = 200, so left = -200)
        float cx = -200f + topLeft.x + sizeDelta.x * 0.5f;
        float cy = topLeft.y - sizeDelta.y * 0.5f;
        var go  = CanvasRect(_infoPanel, childName, new Vector2(cx, cy), sizeDelta);
        var txt = go.AddComponent<Text>();
        txt.font = _font; txt.text = text; txt.fontSize = size;
        txt.fontStyle = style; txt.color = color; txt.alignment = align;
        txt.horizontalOverflow = HorizontalWrapMode.Wrap;
        txt.verticalOverflow   = VerticalWrapMode.Overflow;
        return txt;
    }

    // ?? Top bar ???????????????????????????????????????????????????????????????

    void BuildTopBar()
    {
        var bar = new GameObject("TopBar");
        bar.transform.SetParent(_canvas.transform, false);
        var rt      = bar.AddComponent<RectTransform>();
        rt.anchorMin = new Vector2(0,1); rt.anchorMax = new Vector2(1,1);
        rt.pivot     = new Vector2(0.5f,1);
        rt.anchoredPosition = Vector2.zero; rt.sizeDelta = new Vector2(0,70);
        bar.AddComponent<Image>().color = new Color(0,0,0,0.65f);

        var titleGO = new GameObject("Title"); titleGO.transform.SetParent(bar.transform, false);
        var title   = titleGO.AddComponent<Text>();
        title.font  = _font; title.text = "WORLD MAP"; title.fontSize = 36;
        title.fontStyle = FontStyle.Bold; title.color = new Color(0.6f,1f,0.6f);
        title.alignment = TextAnchor.MiddleLeft;
        var trt = titleGO.GetComponent<RectTransform>();
        trt.anchorMin = Vector2.zero; trt.anchorMax = Vector2.one;
        trt.offsetMin = new Vector2(24,0); trt.offsetMax = new Vector2(-220,0);

        var coordGO  = new GameObject("Coord"); coordGO.transform.SetParent(bar.transform, false);
        var coord    = coordGO.AddComponent<Text>();
        coord.font   = _font; coord.text = "49 52N  19 02E  |  TACTICAL OVERVIEW";
        coord.fontSize = 15; coord.color = new Color(0.4f,0.7f,0.4f,0.8f);
        coord.alignment = TextAnchor.MiddleRight;
        var crt = coordGO.GetComponent<RectTransform>();
        crt.anchorMin = Vector2.zero; crt.anchorMax = Vector2.one;
        crt.offsetMin = new Vector2(0,0); crt.offsetMax = new Vector2(-24,0);

        // Controller hint ? bottom-centre with dark backing
        var hintBG = new GameObject("ControllerHint");
        hintBG.transform.SetParent(_canvas.transform, false);
        var hbrt = hintBG.AddComponent<RectTransform>();
        hbrt.anchorMin = new Vector2(0.5f, 0f);
        hbrt.anchorMax = new Vector2(0.5f, 0f);
        hbrt.pivot            = new Vector2(0.5f, 0f);
        hbrt.sizeDelta        = new Vector2(1100f, 90f);
        hbrt.anchoredPosition = new Vector2(0f, 10f);
        var hbImg = hintBG.AddComponent<Image>();
        hbImg.color = new Color(0f, 0f, 0f, 0.6f);
        hbImg.raycastTarget = false;

        var hintGO = new GameObject("HintText");
        hintGO.transform.SetParent(hintBG.transform, false);
        var hrt = hintGO.AddComponent<RectTransform>();
        hrt.anchorMin = Vector2.zero; hrt.anchorMax = Vector2.one;
        hrt.offsetMin = new Vector2(16f, 0f); hrt.offsetMax = new Vector2(-16f, 0f);
        var hintTxt = hintGO.AddComponent<Text>();
        hintTxt.font      = _font;
        hintTxt.text      = "CONTROLLER:   ? ?  Choose zone     A  Deploy     B  Back";
        hintTxt.fontSize  = 36;
        hintTxt.color     = new Color(0.7f, 1f, 0.7f, 1f);
        hintTxt.alignment = TextAnchor.MiddleCenter;
        hintTxt.raycastTarget = false;

        // Menu button (top-left)
        var mGO  = CanvasRect(_canvas.gameObject, "MenuBtn",
            new Vector2(-820f, -100f), new Vector2(160f, 50f),
            new Vector2(0.5f,1f), new Vector2(0.5f,1f), new Vector2(0.5f,1f));
        var mImg = mGO.AddComponent<Image>(); mImg.color = new Color(0.18f,0.18f,0.18f,0.9f);
        _menuButton = mGO.AddComponent<Button>(); _menuButton.targetGraphic = mImg;
        var mc = _menuButton.colors;
        mc.selectedColor    = new Color(1f, 0.95f, 0.3f, 1f);
        mc.highlightedColor = new Color(0.35f, 0.35f, 0.35f, 1f);
        mc.colorMultiplier  = 1.4f;
        _menuButton.colors  = mc;
        _menuButton.onClick.AddListener(() => SceneManager.LoadScene(menuSceneName));
        var mLbl = new GameObject("L"); mLbl.transform.SetParent(_menuButton.transform, false);
        var mTxt = mLbl.AddComponent<Text>();
        mTxt.font = _font; mTxt.text = "< MENU"; mTxt.fontSize = 22;
        mTxt.fontStyle = FontStyle.Bold; mTxt.color = Color.white;
        mTxt.alignment = TextAnchor.MiddleCenter;
        Fill(mLbl.GetComponent<RectTransform>());

        // Replay the opening scene (below the menu button), then come back to this map
        if (!string.IsNullOrEmpty(introSceneName))
        {
            var iGO  = CanvasRect(_canvas.gameObject, "IntroBtn",
                new Vector2(-820f, -160f), new Vector2(160f, 50f),
                new Vector2(0.5f,1f), new Vector2(0.5f,1f), new Vector2(0.5f,1f));
            var iImg = iGO.AddComponent<Image>(); iImg.color = new Color(0.18f,0.18f,0.18f,0.9f);
            var iBtn = iGO.AddComponent<Button>(); iBtn.targetGraphic = iImg;
            var ic = iBtn.colors;
            ic.selectedColor    = new Color(1f, 0.95f, 0.3f, 1f);
            ic.highlightedColor = new Color(0.35f, 0.35f, 0.35f, 1f);
            ic.colorMultiplier  = 1.4f;
            iBtn.colors = ic;
            iBtn.onClick.AddListener(() =>
            {
                IntroCutscene.ReturnToScene = SceneManager.GetActiveScene().name;
                SceneManager.LoadScene(introSceneName);
            });
            var iLbl = new GameObject("L"); iLbl.transform.SetParent(iBtn.transform, false);
            var iTxt = iLbl.AddComponent<Text>();
            iTxt.font = _font; iTxt.text = "? INTRO"; iTxt.fontSize = 22;
            iTxt.fontStyle = FontStyle.Bold; iTxt.color = Color.white;
            iTxt.alignment = TextAnchor.MiddleCenter;
            Fill(iLbl.GetComponent<RectTransform>());
        }

        // Credits button: your credits scene if one is named, otherwise rolled over this screen
        ScrollingCredits.CustomScene = creditsSceneName;
        float credY = string.IsNullOrEmpty(introSceneName) ? -160f : -220f;
        var cGO  = CanvasRect(_canvas.gameObject, "CreditsBtn",
            new Vector2(-820f, credY), new Vector2(160f, 50f),
            new Vector2(0.5f,1f), new Vector2(0.5f,1f), new Vector2(0.5f,1f));
        var cImg = cGO.AddComponent<Image>(); cImg.color = new Color(0.18f,0.18f,0.18f,0.9f);
        var cBtn = cGO.AddComponent<Button>(); cBtn.targetGraphic = cImg;
        var cc = cBtn.colors;
        cc.selectedColor    = new Color(1f, 0.95f, 0.3f, 1f);
        cc.highlightedColor = new Color(0.35f, 0.35f, 0.35f, 1f);
        cc.colorMultiplier  = 1.4f;
        cBtn.colors = cc;
        cBtn.onClick.AddListener(() => ScrollingCredits.Play(SceneManager.GetActiveScene().name));
        var cLbl = new GameObject("L"); cLbl.transform.SetParent(cBtn.transform, false);
        var cTxt = cLbl.AddComponent<Text>();
        cTxt.font = _font; cTxt.text = "CREDITS"; cTxt.fontSize = 22;
        cTxt.fontStyle = FontStyle.Bold; cTxt.color = Color.white;
        cTxt.alignment = TextAnchor.MiddleCenter;
        Fill(cLbl.GetComponent<RectTransform>());
    }

    // ?? Controller navigation ?????????????????????????????????????????????????

    void WireNavigation()
    {
        // Nodes navigate left/right between each other; down opens the deploy button
        // First node's left goes to the menu button
        for (int i = 0; i < _nodeButtons.Length; i++)
        {
            if (_nodeButtons[i] == null) continue;
            var nav = Navigation.defaultNavigation;
            nav.mode = Navigation.Mode.Explicit;
            nav.selectOnLeft  = i > 0 ? _nodeButtons[i - 1] : _menuButton;
            nav.selectOnRight = i < _nodeButtons.Length - 1 ? _nodeButtons[i + 1] : null;
            nav.selectOnDown  = _deployButton;
            _nodeButtons[i].navigation = nav;
        }

        // Menu button ? right goes back to first node
        if (_menuButton != null)
        {
            var nav = Navigation.defaultNavigation;
            nav.mode = Navigation.Mode.Explicit;
            nav.selectOnRight = _firstNodeButton;
            _menuButton.navigation = nav;
        }

        // Deploy button navigates up back to the last selected node
        if (_deployButton != null)
        {
            var nav = Navigation.defaultNavigation;
            nav.mode = Navigation.Mode.Explicit;
            // selectOnUp is updated dynamically in SelectLevel
            nav.selectOnUp = _firstNodeButton;
            _deployButton.navigation = nav;
        }
    }

    // ?? Interaction ???????????????????????????????????????????????????????????

    void SelectLevel(int index)
    {
        _selectedLevel = index;
        _pulseTarget   = _nodeRings[index].transform;
        _pulseT        = 0f;

        for (int i = 0; i < _nodeRings.Length; i++)
            if (_nodeRings[i] != null)
                _nodeRings[i].color = i == index
                    ? new Color(0.5f,1.0f,0.5f,1.0f)
                    : new Color(0.25f,0.6f,0.25f,0.6f);

        var  lvl     = levels[index];
        bool beaten  = LevelProgress.IsBeaten(index);
        bool owned   = DLCOwned(lvl);
        int  best    = LevelProgress.BestScore(index);

        string nameStr = beaten ? lvl.displayName + "  +" : lvl.displayName;
        string descStr = lvl.description;

        int last = LevelProgress.LastScore(index);

        if (lvl.isDLC && !owned)
        {
            descStr += "\\n\\nDLC CONTENT\\nPrice: " + lvl.dlcPrice + "\\nPurchase on Steam to play this level.";
        }
        else
        {
            if (best > 0)  descStr += "\\n\\nBEST  " + best.ToString("N0");
            if (last > 0)  descStr += "\\nLAST  " + last.ToString("N0");
        }

        SetPanelText("LevelName", nameStr);
        SetPanelText("Stars",     Stars(lvl.difficulty));
        SetPanelText("Desc",      descStr);

        // Swap deploy button label and colour
        var deployGO  = _infoPanel.transform.Find("DeployBtn");
        if (deployGO != null)
        {
            var deployImg = deployGO.GetComponent<Image>();
            var deployLbl = deployGO.Find("L")?.GetComponent<Text>();
            bool canPlay  = LevelProgress.IsUnlocked(index) && owned;

            if (deployImg != null)
                deployImg.color = canPlay
                    ? new Color(0.1f, 0.55f, 0.15f)
                    : new Color(0.4f, 0.2f, 0.7f);
            if (deployLbl != null)
                deployLbl.text = canPlay ? "DEPLOY" : "GET DLC  " + lvl.dlcPrice;
        }

        _infoPanel.SetActive(true);

        // Point deploy's "up" back at the node we just selected
        if (_deployButton != null && _nodeButtons != null && index < _nodeButtons.Length && _nodeButtons[index] !=
       null)
        {
            var nav = _deployButton.navigation;
            nav.selectOnUp = _nodeButtons[index];
            _deployButton.navigation = nav;
            UnityEngine.EventSystems.EventSystem.current.SetSelectedGameObject(_deployButton.gameObject);
        }
    }

    void DeploySelected()
    {
        if (_selectedLevel < 0 || _selectedLevel >= levels.Length) return;
        var lvl = levels[_selectedLevel];

        if (lvl.isDLC && !DLCOwned(lvl))
        {
            OpenSteamStore(lvl.dlcAppId);
            return;
        }

        // First deploy to the first zone: show the opening scene, which then loads the zone
        if (!string.IsNullOrEmpty(introSceneName) && _selectedLevel == 0 && PlayerPrefs.GetInt(IntroCutscene.SeenK
      ey, 0) == 0)
        {
            SceneManager.LoadScene(introSceneName);
            return;
        }

        SceneManager.LoadScene(lvl.sceneName);
    }

    void SetPanelText(string childName, string value)
    {
        var t = _infoPanel.transform.Find(childName);
        if (t != null) t.GetComponent<Text>().text = value;
    }

    bool DLCOwned(LevelEntry lvl)
    {
        if (!lvl.isDLC) return true;
#if UNITY_EDITOR
        if (forceDLCLocked) return false;
#endif
        if (lvl.dlcAppId == 0) return false;
#if !DISABLESTEAMWORKS
        if (SteamManager.Initialized)
            return Steamworks.SteamApps.BIsDlcInstalled(new Steamworks.AppId_t(lvl.dlcAppId));
#endif
        return false;
    }

    static void OpenSteamStore(uint appId)
    {
#if !DISABLESTEAMWORKS
        if (SteamManager.Initialized)
            Steamworks.SteamFriends.ActivateGameOverlayToStore(
                new Steamworks.AppId_t(appId),
                Steamworks.EOverlayToStoreFlag.k_EOverlayToStoreFlag_AddToCartAndShow);
#endif
    }

    static float SafeAxis(string name)
    {
        try   { return Input.GetAxisRaw(name); }
        catch { return 0f; }
    }

    // Returns D-pad horizontal: checks axis first, then joystick buttons (10-13 layout)
    static float DpadH()
    {
        float v = SafeAxis("DpadX");
        if (Mathf.Abs(v) > 0.3f) return v;
        if (Input.GetKey(KeyCode.JoystickButton13)) return  1f;
        if (Input.GetKey(KeyCode.JoystickButton12)) return -1f;
        return 0f;
    }

    // Returns D-pad vertical: checks axis first, then joystick buttons (10-13 layout)
    static float DpadV()
    {
        float v = SafeAxis("DpadY");
        if (Mathf.Abs(v) > 0.3f) return v;
        if (Input.GetKey(KeyCode.JoystickButton10)) return  1f;
        if (Input.GetKey(KeyCode.JoystickButton11)) return -1f;
        return 0f;
    }

    static string Stars(int difficulty)
    {
        string s = "";
        for (int i = 1; i <= 5; i++) s += i <= difficulty ? "* " : "- ";
        return s.TrimEnd();
    }

    // ?? Programmatic circle sprite ????????????????????????????????????????????

    static Sprite MakeCircleSprite(int size)
    {
        var tex = new Texture2D(size, size, TextureFormat.RGBA32, false);
        tex.filterMode = FilterMode.Bilinear;
        float r = size * 0.5f;
        for (int y = 0; y < size; y++)
        for (int x = 0; x < size; x++)
        {
            float dx = x - r + 0.5f, dy = y - r + 0.5f;
            float d  = Mathf.Sqrt(dx * dx + dy * dy);
            float a  = Mathf.Clamp01((r - d) * 2f);  // soft edge
            tex.SetPixel(x, y, new Color(1,1,1,a));
        }
        tex.Apply();
        return Sprite.Create(tex, new Rect(0,0,size,size), Vector2.one * 0.5f);
    }

    // ?? RectTransform helpers ?????????????????????????????????????????????????

    // Stretch to fill parent
    static GameObject Stretch(GameObject parent, string name)
    {
        var go = new GameObject(name); go.transform.SetParent(parent.transform, false);
        var rt = go.AddComponent<RectTransform>();
        rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
        rt.offsetMin = rt.offsetMax = Vector2.zero;
        return go;
    }

    // Pivot-anchored rect (for terrain patches)
    static GameObject Pivot(GameObject parent, string name, Vector2 pivot, Vector2 size)
    {
        var go = new GameObject(name); go.transform.SetParent(parent.transform, false);
        var rt = go.AddComponent<RectTransform>();
        rt.anchorMin = pivot; rt.anchorMax = pivot; rt.pivot = new Vector2(0.5f,0.5f);
        rt.anchoredPosition = Vector2.zero; rt.sizeDelta = size;
        return go;
    }

    // Centre-anchored rect placed at anchoredPos
    static GameObject CanvasRect(GameObject parent, string name,
        Vector2 anchoredPos, Vector2 sizeDelta,
        Vector2 anchorMin, Vector2 anchorMax, Vector2 pivot)
    {
        var go = new GameObject(name); go.transform.SetParent(parent.transform, false);
        var rt = go.AddComponent<RectTransform>();
        rt.anchorMin = anchorMin; rt.anchorMax = anchorMax; rt.pivot = pivot;
        rt.anchoredPosition = anchoredPos; rt.sizeDelta = sizeDelta;
        return go;
    }

    static GameObject CanvasRect(GameObject parent, string name,
        Vector2 anchoredPos, Vector2 sizeDelta)
    {
        return CanvasRect(parent, name, anchoredPos, sizeDelta,
            new Vector2(0.5f,0.5f), new Vector2(0.5f,0.5f), new Vector2(0.5f,0.5f));
    }

    // Fill parent rect completely
    static void Fill(RectTransform rt)
    {
        rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
        rt.offsetMin = rt.offsetMax = Vector2.zero;
    }
}

[System.Serializable]
public class LevelEntry
{
    public string  displayName;
    public string  sceneName;
    [TextArea(2,4)]
    public string  description;
    [Range(1,5)]
    public int     difficulty = 1;
    public Vector2 mapPos;

    [Header("DLC")]
    public bool isDLC      = false;
    public uint dlcAppId   = 0;      // Steam DLC App ID ? fill in Inspector
    public string dlcPrice = "$4.99";
}`,
      },
      {
        id: "Scripts__MainMenu",
        path: "Scripts\\MainMenu.cs",
        name: "MainMenu.cs",
        description: `Controls the main-menu scene: button handlers for Play, Settings, Credits, and Quit. Also handles the initial boot flow — skips intro if already seen (PlayerPrefs) and applies saved resolution/audio settings.`,
        code: `using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.EventSystems;
using UnityEngine.UI;
using TMPro;

public class MainMenu : MonoBehaviour
{
    [Tooltip("The Play button ? auto-selected on scene load so controllers have focus immediately")]
    public Button firstSelectedButton;

    [Tooltip("The Leaderboard button in the menu")]
    public Button leaderboardButton;

    [Tooltip("Drag the LeaderboardUI GameObject here")]
    public LeaderboardUI leaderboardUI;

    [Tooltip("The Settings button in the main menu")]
    public Button settingsButton;

    private float _navCooldown;
    private const float NavDelay = 0.2f;

    void Start()
    {
        CreateBuildLabel();
        HideMultiplayerButtonInSoloBuild();

        if (leaderboardUI == null)
            leaderboardUI = FindFirstObjectByType<LeaderboardUI>();

        if (firstSelectedButton != null)
            EventSystem.current.SetSelectedGameObject(firstSelectedButton.gameObject);

        if (leaderboardButton != null && leaderboardUI != null)
        {
            leaderboardButton.onClick.RemoveAllListeners();
            leaderboardButton.onClick.AddListener(leaderboardUI.OpenLeaderboard);
        }

        if (settingsButton != null)
        {
            settingsButton.onClick.RemoveAllListeners();
            settingsButton.onClick.AddListener(OpenSettings);
        }
    }

    public void OpenSettings()
    {
        if (SettingsDocument.Instance != null)
            SettingsDocument.Instance.Open();
    }

    void Update()
    {
        // When switching from mouse to controller with nothing selected, restore focus ?
        // but not while a UI Toolkit overlay (settings / leaderboard) has focus instead
        bool usingController = PlayerInput.Instance != null
            ? PlayerInput.Instance.IsUsingController
            : Input.GetJoystickNames().Length > 0;

        bool overlayOpen = (SettingsDocument.Instance != null && SettingsDocument.Instance.IsOpen)
                        || (leaderboardUI != null && leaderboardUI.IsOpen);

        if (!overlayOpen)
        {
            if (usingController && EventSystem.current.currentSelectedGameObject == null)
            {
                if (firstSelectedButton != null)
                    EventSystem.current.SetSelectedGameObject(firstSelectedButton.gameObject);
            }
            else if (!usingController && EventSystem.current.currentSelectedGameObject != null)
            {
                EventSystem.current.SetSelectedGameObject(null);
            }

            // D-pad navigation only ? StandaloneInputModule handles stick Vertical already.
            // Only override with D-pad so there's no double-fire on the stick.
            _navCooldown -= Time.unscaledDeltaTime;
            if (usingController && _navCooldown <= 0f)
            {
                float dv = DpadV();
                if (Mathf.Abs(dv) > 0.3f)
                {
                    var sel = EventSystem.current?.currentSelectedGameObject?.GetComponent<Selectable>();
                    if (sel != null)
                    {
                        Selectable next = dv > 0f ? sel.FindSelectableOnUp() : sel.FindSelectableOnDown();
                        if (next != null)
                        {
                            EventSystem.current.SetSelectedGameObject(next.gameObject);
                            _navCooldown = NavDelay;
                        }
                    }
                }
            }
        }
        else if (EventSystem.current.currentSelectedGameObject != null)
        {
            // Clear uGUI selection so the menu button doesn't stay highlighted behind the overlay
            EventSystem.current.SetSelectedGameObject(null);
        }
    }

    static float DpadV()
    {
        try
        {
            float v = Input.GetAxisRaw("DpadY");
            if (Mathf.Abs(v) > 0.3f) return v;
        }
        catch { }
        if (Input.GetKey(KeyCode.JoystickButton10)) return  1f;
        if (Input.GetKey(KeyCode.JoystickButton11)) return -1f;
        return 0f;
    }

    void CreateBuildLabel()
    {
        var canvas = FindFirstObjectByType<Canvas>();
        if (canvas == null) return;

        var go = new GameObject("BuildVersionLabel");
        go.transform.SetParent(canvas.transform, false);

        var rect = go.AddComponent<RectTransform>();
        rect.anchorMin = new Vector2(1f, 0f);
        rect.anchorMax = new Vector2(1f, 0f);
        rect.pivot     = new Vector2(1f, 0f);
        rect.anchoredPosition = new Vector2(-10f, 8f);
        rect.sizeDelta = new Vector2(300f, 30f);

        var tmp = go.AddComponent<TextMeshProUGUI>();
        tmp.text = "v" + Application.version;
        tmp.fontSize = 16f;
        tmp.alignment = TextAlignmentOptions.BottomRight;
        tmp.color = new Color(1f, 1f, 1f, 0.45f);
    }

    public void LaunchGame()
    {
        Time.timeScale = 1f;
        SceneManager.LoadScene("Map");
    }

    public void LaunchMultiplayer()
    {
#if MULTI_BUILD
        Time.timeScale = 1f;
        SceneManager.LoadScene("MapMulti");
#endif
    }

    // Without MULTI_BUILD the multiplayer scripts don't exist, so hide any menu button
    // that is wired to LaunchMultiplayer. Nothing to assign in the Inspector.
    void HideMultiplayerButtonInSoloBuild()
    {
#if !MULTI_BUILD
        foreach (var button in FindObjectsByType<Button>(FindObjectsInactive.Include, FindObjectsSortMode.None))
        {
            var onClick = button.onClick;
            for (int i = 0; i < onClick.GetPersistentEventCount(); i++)
            {
                if (onClick.GetPersistentMethodName(i) != nameof(LaunchMultiplayer)) continue;
                button.gameObject.SetActive(false);
                break;
            }
        }
#endif
    }

    public void QuitGame()
    {
        Application.Quit();
    }
}`,
      },
      {
        id: "Scripts__StartupRedirect",
        path: "Scripts\\StartupRedirect.cs",
        name: "StartupRedirect.cs",
        description: `Boot-scene script that runs once: checks PlayerPrefs for first-run flag, plays the intro cutscene if needed, then loads the main menu — ensuring the intro is only shown once.`,
        code: `using UnityEngine;
using UnityEngine.SceneManagement;

// Sends each build to its own main menu.
// Multiplayer build (MULTI_BUILD on): the solo menu redirects to the multiplayer menu.
// Solo build: the multiplayer menu redirects back to the solo menu.
// Put it on an active object in the menu scene(s).
public class StartupRedirect : MonoBehaviour
{
    public string soloMenu  = "Menu";
    public string multiMenu = "MenuMulti";

    void Awake()
    {
        string current = SceneManager.GetActiveScene().name;
#if MULTI_BUILD
        if (current == soloMenu && !string.IsNullOrEmpty(multiMenu))
            SceneManager.LoadScene(multiMenu);
#else
        if (current == multiMenu && !string.IsNullOrEmpty(soloMenu))
            SceneManager.LoadScene(soloMenu);
#endif
    }
}`,
      },
      {
        id: "Scripts__IntroCutscene",
        path: "Scripts\\IntroCutscene.cs",
        name: "IntroCutscene.cs",
        description: `Self-contained intro sequence: drives a series of fullscreen panels/text slides with fade transitions and voice-over audio before handing control to the main menu or first scene.`,
        code: `using System.Collections;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

/// <summary>
/// Opening lore voiceover with subtitles. Put this on any object in your intro scene:
/// it starts by itself, speaks each line, then loads <see cref="nextScene"/>.
/// The scene supplies the visuals; this only adds subtitles and the voice.
/// Voice files are Resources/VoiceOvers/Intro/Intro0..N.wav, made by
/// Tools > Generate Intro Voices. A missing file just shows the text.
/// Skip: Space, Enter, Escape, click, or controller A / B / Start.
/// </summary>
public class IntroCutscene : MonoBehaviour
{
    public const string SeenKey = "IntroSeen";

    /// <summary>Set by a replay button: the scene to return to instead of nextScene.</summary>
    public static string ReturnToScene;

    [Tooltip("Scene loaded when the intro ends or is skipped (the zone you deployed to)")]
    public string nextScene = "Game";
    [Tooltip("Cover the screen with black (turn off if your scene has its own visuals)")]
    public bool blackBackground = false;
    [Tooltip("Seconds of quiet before the first line")]
    public float startDelay = 1f;

    // Keep in step with Editor/GenerateIntroVoices.ps1 (same order, same wording)
    public static readonly string[] Lines =
    {
        "They came without warning. Silent ships, hanging over our cities.",
        "They did not attack. They collected. The fallen, fresh and old. It made no difference to them.",
        "Then the dead stood up, and they obeyed a signal we could not trace.",
        "Zone Alpha fell first. Then the Bravo military district. Four hundred soldiers, gone in six minutes.",
        "The signal leads to Zone Charlie. That is where this ends.",
        "You are the last soldier we can send. Hold your ground. If one reaches you, it is over.",
    };

    GameObject _canvasGO;
    Text _text, _hint;
    AudioSource _audio;
    bool _skip;
    float _startTime;

    void Start()
    {
        Time.timeScale = 1f;
        _startTime = Time.unscaledTime;
        BuildUI();

        // A new scene with no camera listener is silent
        if (FindFirstObjectByType<AudioListener>() == null)
            gameObject.AddComponent<AudioListener>();
        AudioListener.pause = false;

        _audio = gameObject.AddComponent<AudioSource>();
        _audio.ignoreListenerPause = true;
        _audio.playOnAwake = false;
        _audio.spatialBlend = 0f;
        if (AudioManager.Instance != null)
        {
            _audio.outputAudioMixerGroup = AudioManager.Instance.narratorGroup;
            _audio.volume = AudioManager.Instance.NarratorVolume;
        }

        StartCoroutine(Run());
    }

    void Update()
    {
        if (Time.unscaledTime - _startTime < 0.5f) return;
        if (Input.GetKeyDown(KeyCode.Space) || Input.GetKeyDown(KeyCode.Return) || Input.GetKeyDown(KeyCode.Keypad
      Enter)
            || Input.GetKeyDown(KeyCode.Escape) || Input.GetMouseButtonDown(0)
            || Input.GetKeyDown(KeyCode.JoystickButton0) || Input.GetKeyDown(KeyCode.JoystickButton1)
            || Input.GetKeyDown(KeyCode.JoystickButton7))
            _skip = true;
    }

    IEnumerator Run()
    {
        yield return Wait(startDelay);

        for (int i = 0; i < Lines.Length && !_skip; i++)
        {
            _text.text = Lines[i];

            AudioClip clip = Resources.Load<AudioClip>("VoiceOvers/Intro/Intro" + i);
            if (clip != null) { _audio.clip = clip; _audio.Play(); }
            else Debug.LogWarning("[IntroCutscene] Missing Resources/VoiceOvers/Intro/Intro" + i + ": run Tools > 
      Generate Intro Voices.");
            float hold = clip != null ? clip.length : 2f + Lines[i].Length * 0.06f;

            yield return Fade(0f, 1f, 0.8f);
            yield return Wait(hold);
            if (_skip) break;
            yield return Fade(1f, 0f, 0.6f);
            yield return Wait(0.5f);
        }

        _audio.Stop();
        Finish();
    }

    // Waits unless the player skips
    IEnumerator Wait(float seconds)
    {
        float t = 0f;
        while (t < seconds && !_skip) { t += Time.unscaledDeltaTime; yield return null; }
    }

    IEnumerator Fade(float from, float to, float time)
    {
        float t = 0f;
        while (t < time && !_skip)
        {
            t += Time.unscaledDeltaTime;
            SetTextAlpha(Mathf.Lerp(from, to, t / time));
            yield return null;
        }
        SetTextAlpha(to);
    }

    void SetTextAlpha(float a)
    {
        Color c = _text.color; c.a = a; _text.color = c;
    }

    void Finish()
    {
        PlayerPrefs.SetInt(SeenKey, 1);
        PlayerPrefs.Save();

        // A replay from the map goes back to the map, not on into the zone
        string target = string.IsNullOrEmpty(ReturnToScene) ? nextScene : ReturnToScene;
        ReturnToScene = null;
        SceneManager.LoadScene(target);
    }

    // ?? UI ????????????????????????????????????????????????????????????????

    void BuildUI()
    {
        _canvasGO = new GameObject("IntroCutsceneCanvas");
        _canvasGO.transform.SetParent(transform, false);
        var canvas = _canvasGO.AddComponent<Canvas>();
        canvas.renderMode = RenderMode.ScreenSpaceOverlay;
        canvas.sortingOrder = 5000;
        var scaler = _canvasGO.AddComponent<CanvasScaler>();
        scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1920, 1080);
        scaler.matchWidthOrHeight = 0.5f;

        if (blackBackground)
        {
            var bg = NewGraphic<Image>("Black", _canvasGO.transform);
            bg.color = Color.black;
            bg.raycastTarget = false;
            Stretch(bg.rectTransform);
        }

        // Dark band behind the subtitles so they read over any scene
        var band = NewGraphic<Image>("Band", _canvasGO.transform);
        band.color = new Color(0f, 0f, 0f, 0.6f);
        band.raycastTarget = false;
        var br = band.rectTransform;
        br.anchorMin = new Vector2(0f, 0f); br.anchorMax = new Vector2(1f, 0f);
        br.pivot = new Vector2(0.5f, 0f);
        br.sizeDelta = new Vector2(0f, 230f);
        br.anchoredPosition = Vector2.zero;

        _text = NewText("Line", 42, TextAnchor.MiddleCenter, new Color(1f, 1f, 1f, 0f));
        var rt = _text.rectTransform;
        rt.anchorMin = rt.anchorMax = new Vector2(0.5f, 0f);
        rt.pivot = new Vector2(0.5f, 0.5f);
        rt.sizeDelta = new Vector2(1500, 180);
        rt.anchoredPosition = new Vector2(0f, 115f);
        _text.raycastTarget = false;

        _hint = NewText("Hint", 24, TextAnchor.LowerRight, new Color(1f, 1f, 1f, 0.5f));
        _hint.text = "SPACE / ENTER / A  Skip";
        var hr = _hint.rectTransform;
        hr.anchorMin = Vector2.zero; hr.anchorMax = Vector2.one;
        hr.offsetMin = new Vector2(40, 20); hr.offsetMax = new Vector2(-40, -20);
        _hint.raycastTarget = false;
    }

    static T NewGraphic<T>(string name, Transform parent) where T : Graphic
    {
        var go = new GameObject(name);
        go.transform.SetParent(parent, false);
        return go.AddComponent<T>();
    }

    Text NewText(string name, int size, TextAnchor anchor, Color color)
    {
        var t = NewGraphic<Text>(name, _canvasGO.transform);
        t.font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        t.fontSize = size;
        t.alignment = anchor;
        t.color = color;
        t.horizontalOverflow = HorizontalWrapMode.Wrap;
        t.verticalOverflow = VerticalWrapMode.Overflow;
        return t;
    }

    static void Stretch(RectTransform rt)
    {
        rt.anchorMin = Vector2.zero; rt.anchorMax = Vector2.one;
        rt.offsetMin = rt.offsetMax = Vector2.zero;
    }
}`,
      },
      {
        id: "Scripts__ScrollingCredits",
        path: "Scripts\\ScrollingCredits.cs",
        name: "ScrollingCredits.cs",
        description: `Self-contained end-credits overlay: scrolls a list of name/role pairs upward at a configurable speed, then fades out and loads the main menu. Needs no scene of its own.`,
        code: `using System.Collections;
using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

/// <summary>
/// End credits: names scroll up a black screen. Needs no scene: call
/// ScrollingCredits.Play("Map") from anywhere and it draws over the current scene,
/// then loads the scene you name.
/// Escape / controller B / Start skips. Holding Space, Enter, A or the mouse speeds it up.
/// </summary>
public class ScrollingCredits : MonoBehaviour
{
    public const string SeenKey = "CreditsSeen";

    /// <summary>True while the credits are on screen.</summary>
    public static bool Playing { get; private set; }

    // (text, kind): 0 = title, 1 = role heading, 2 = name, 3 = gap
    static readonly (string text, int kind)[] Lines =
    {
        ("ANOTHER ZOMBIE SHOOTER", 0),
        ("", 3),
        ("THE TEAM", 1),
        ("Daniel Dukat", 2),
        ("", 3),
        ("PLAYTESTERS", 1),
        ("KILLACOSM", 2),
        ("Wash Ya Hands", 2),
        ("Rjljones", 2),
        ("Migcreatesgames", 2),
        ("MegaTeamUp", 2),
        ("K", 2),
        ("Koda716", 2),
        ("Girthy Pickle", 2),
        ("Boulean", 2),
        ("", 3),
        ("BUILT WITH", 1),
        ("Unity", 2),
        ("Steamworks.NET by Riley Labrecque", 2),
        ("Mirror Networking", 2),
        ("FizzySteamworks", 2),
        ("", 3),
        ("THANK YOU FOR PLAYING", 1),
    };

    public float scrollSpeed = 90f;      // canvas units per second
    public float fastMultiplier = 4f;

    [Header("Your own names")]
    [Tooltip("Show the names typed in the box below")]
    public bool useTextBox = true;
    [Tooltip("Show the names in Assets/Resources/CreditsNames.txt")]
    public bool useNamesFile = true;
    [Tooltip("One per line, shown just before THANK YOU FOR PLAYING.\\nStart a line with # for a heading, e.g. \\"# 
      SPECIAL THANKS\\". A blank line leaves a gap.")]
    [TextArea(6, 20)]
    public string extraCredits = "";

    [Header("When placed in your own credits scene")]
    [Tooltip("Scene loaded afterwards, unless a map button asked to come back to a specific map")]
    public string nextScene = "Map";
    [Tooltip("Cover the screen with black (turn off if your scene has its own background)")]
    public bool blackBackground = true;

    /// <summary>Your credits scene, set by the map screens. Empty = draw the credits over the current scene.</sum
      mary>
    public static string CustomScene = "";

    /// <summary>Set before loading the credits scene so it returns to this scene (Map or MapMulti).</summary>
    public static string ReturnToScene = "";

    string _thenLoad;
    GameObject _canvasGO;
    RectTransform _content;
    bool _skip;
    float _startTime;

    /// <summary>
    /// Plays the credits, marks them seen, then loads <paramref name="thenLoad"/>.
    /// Uses your credits scene if the map screens named one, otherwise draws over the current scene.
    /// </summary>
    public static void Play(string thenLoad)
    {
        if (Playing) return;

        if (!string.IsNullOrEmpty(CustomScene) && Application.CanStreamedLevelBeLoaded(CustomScene))
        {
            ReturnToScene = thenLoad;
            Time.timeScale = 1f;
            SceneManager.LoadScene(CustomScene);
            return;
        }

        Playing = true;
        var go = new GameObject("ScrollingCredits");
        go.AddComponent<ScrollingCredits>()._thenLoad = thenLoad;
    }

    void Start()
    {
        // Placed in a scene by hand (not started by Play): run on its own
        if (_thenLoad == null)
        {
            Playing = true;
            _thenLoad = string.IsNullOrEmpty(ReturnToScene) ? nextScene : ReturnToScene;
            ReturnToScene = "";
        }
        else blackBackground = true;

        _startTime = Time.unscaledTime;
        BuildUI();

        // Whatever is underneath (map buttons, the win screen) must not react to Enter / A
        // while they are used to speed the credits up
        _eventSystem = UnityEngine.EventSystems.EventSystem.current;
        if (_eventSystem != null) { _eventSystemWasOn = _eventSystem.enabled; _eventSystem.enabled = false; }

        StartCoroutine(Run());
    }

    UnityEngine.EventSystems.EventSystem _eventSystem;
    bool _eventSystemWasOn;

    void RestoreEventSystem()
    {
        if (_eventSystem != null && _eventSystemWasOn) _eventSystem.enabled = true;
        _eventSystem = null;
    }

    void Update()
    {
        if (Time.unscaledTime - _startTime < 0.5f) return;
        if (Input.GetKeyDown(KeyCode.Escape) || Input.GetKeyDown(KeyCode.JoystickButton1) || Input.GetKeyDown(KeyC
      ode.JoystickButton7))
            _skip = true;
    }

    IEnumerator Run()
    {
        // Wait a frame so the layout has measured the text
        yield return null;
        LayoutRebuilder.ForceRebuildLayoutImmediate(_content);
        yield return null;

        float screenH = ((RectTransform)_canvasGO.transform).rect.height;
        float endY = _content.rect.height + screenH + 40f;
        float y = 0f;

        while (y < endY && !_skip)
        {
            bool fast = Input.GetKey(KeyCode.Space) || Input.GetKey(KeyCode.Return) || Input.GetKey(KeyCode.Keypad
      Enter)
                     || Input.GetKey(KeyCode.JoystickButton0) || Input.GetMouseButton(0);
            y += scrollSpeed * (fast ? fastMultiplier : 1f) * Time.unscaledDeltaTime;
            _content.anchoredPosition = new Vector2(0f, y);
            yield return null;
        }

        Finish();
    }

    void Finish()
    {
        PlayerPrefs.SetInt(SeenKey, 1);
        PlayerPrefs.Save();
        Playing = false;
        RestoreEventSystem();
        Time.timeScale = 1f;
        AudioListener.pause = false;
        if (_canvasGO != null) Destroy(_canvasGO);
        string scene = _thenLoad;
        Destroy(gameObject);
        if (!string.IsNullOrEmpty(scene)) SceneManager.LoadScene(scene);
    }

    void OnDestroy()
    {
        Playing = false;
        RestoreEventSystem();
        if (_canvasGO != null) Destroy(_canvasGO);
    }

    // ?? UI ????????????????????????????????????????????????????????????????

    void BuildUI()
    {
        _canvasGO = new GameObject("CreditsCanvas");
        _canvasGO.transform.SetParent(transform, false);
        var canvas = _canvasGO.AddComponent<Canvas>();
        canvas.renderMode = RenderMode.ScreenSpaceOverlay;
        canvas.sortingOrder = 6000;
        var scaler = _canvasGO.AddComponent<CanvasScaler>();
        scaler.uiScaleMode = CanvasScaler.ScaleMode.ScaleWithScreenSize;
        scaler.referenceResolution = new Vector2(1920, 1080);
        scaler.matchWidthOrHeight = 0.5f;
        _canvasGO.AddComponent<GraphicRaycaster>();

        if (blackBackground)
        {
            var bgGO = new GameObject("Black");
            bgGO.transform.SetParent(_canvasGO.transform, false);
            var bg = bgGO.AddComponent<Image>();
            bg.color = Color.black;
            bg.raycastTarget = true;     // clicks must not reach a map or menu underneath
            var br = bg.rectTransform;
            br.anchorMin = Vector2.zero; br.anchorMax = Vector2.one;
            br.offsetMin = br.offsetMax = Vector2.zero;
        }

        // The scrolling block hangs from the bottom edge of the screen and moves up
        var cGO = new GameObject("Content");
        cGO.transform.SetParent(_canvasGO.transform, false);
        _content = cGO.AddComponent<RectTransform>();
        _content.anchorMin = _content.anchorMax = new Vector2(0.5f, 0f);
        _content.pivot = new Vector2(0.5f, 1f);
        _content.sizeDelta = new Vector2(1400f, 0f);
        _content.anchoredPosition = Vector2.zero;
        var layout = cGO.AddComponent<VerticalLayoutGroup>();
        layout.childAlignment = TextAnchor.UpperCenter;
        layout.childControlWidth = true; layout.childControlHeight = true;
        layout.childForceExpandWidth = true; layout.childForceExpandHeight = false;
        layout.spacing = 14f;
        var fitter = cGO.AddComponent<ContentSizeFitter>();
        fitter.verticalFit = ContentSizeFitter.FitMode.PreferredSize;

        Font font = Resources.GetBuiltinResource<Font>("LegacyRuntime.ttf");
        for (int i = 0; i < Lines.Length; i++)
        {
            // Your own names go just before the closing "THANK YOU" line
            if (i == Lines.Length - 1) AddExtraCredits(font);
            AddLine(font, Lines[i].text, Lines[i].kind);
        }

        var hint = NewText(font, "ESC / B  Skip      Hold SPACE / A  Faster", 24, FontStyle.Normal,
            new Color(1f, 1f, 1f, 0.4f), TextAnchor.LowerRight, _canvasGO.transform);
        var hr = hint.rectTransform;
        hr.anchorMin = Vector2.zero; hr.anchorMax = Vector2.one;
        hr.offsetMin = new Vector2(40f, 20f); hr.offsetMax = new Vector2(-40f, -20f);
    }

    void AddExtraCredits(Font font)
    {
        // Names come from the text box on this component and/or the shared file
        // Resources/CreditsNames.txt (the file is also what the credits use when they roll over
        // a screen with no credits scene). Each can be switched on or off in the Inspector.
        string text = "";
        if (useTextBox && !string.IsNullOrWhiteSpace(extraCredits))
            text += extraCredits + "\\n";
        if (useNamesFile)
        {
            var file = Resources.Load<TextAsset>("CreditsNames");
            if (file != null) text += file.text;
        }
        if (string.IsNullOrWhiteSpace(text)) return;

        AddLine(font, "", 3);
        foreach (string raw in text.Split('\\n'))
        {
            string line = raw.Trim();
            if (line.StartsWith("//")) continue;                                  // a comment
            if (line.Length == 0) AddLine(font, "", 3);                          // blank line = gap
            else if (line.StartsWith("#")) AddLine(font, line.TrimStart('#').Trim().ToUpperInvariant(), 1);  // # 
      Heading
            else AddLine(font, line, 2);                                          // a name
        }
        AddLine(font, "", 3);
    }

    void AddLine(Font font, string text, int kind)
    {
        int size; FontStyle style; Color color; float height;
        switch (kind)
        {
            case 0:  size = 84; style = FontStyle.Bold; color = new Color(0.9f, 0.15f, 0.1f); height = 130f; break
      ;
            case 1:  size = 40; style = FontStyle.Bold; color = new Color(1f, 0.85f, 0.3f);   height = 70f;  break
      ;
            case 2:  size = 36; style = FontStyle.Normal; color = Color.white;                 height = 52f;  brea
      k;
            default: size = 20; style = FontStyle.Normal; color = Color.clear;                 height = 90f;  brea
      k;
        }
        var t = NewText(font, text, size, style, color, TextAnchor.MiddleCenter, _content);
        var le = t.gameObject.AddComponent<LayoutElement>();
        le.minHeight = le.preferredHeight = height;
    }

    static Text NewText(Font font, string text, int size, FontStyle style, Color color, TextAnchor anchor, Transfo
      rm parent)
    {
        var go = new GameObject("Line");
        go.transform.SetParent(parent, false);
        var t = go.AddComponent<Text>();
        t.font = font; t.text = text; t.fontSize = size; t.fontStyle = style;
        t.color = color; t.alignment = anchor;
        t.horizontalOverflow = HorizontalWrapMode.Wrap;
        t.verticalOverflow = VerticalWrapMode.Overflow;
        t.raycastTarget = false;
        return t;
    }
}`,
      },
      {
        id: "Scripts__Narrator",
        path: "Scripts\\Narrator.cs",
        name: "Narrator.cs",
        description: `Commander voice system: queues lines with a typewriter text effect and paired TTS audio clip. Plays radio lore exchanges between Eagle-1/Eagle-2, banter between Eagle-3/Eagle-4, and alien transmissions on random timers. SayNow(key) interrupts the current line immediately.`,
        code: `using System.Collections;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UIElements;

// Commander panel in the HUD corner. Added by HUDManager; the panel lives in HUD.uxml.
// Call Narrator.Say("key") for one-off lines. Radio lore plays automatically each wave.
public class Narrator : MonoBehaviour
{
    // ?? Voice clip registry ???????????????????????????????????????????????????

    [System.Serializable]
    public class VoiceLine
    {
        public string    key;
        public AudioClip clip;
    }

    [Header("Voice Acting")]
    public AudioSource     voiceSource;         // Eagle-1 (female, lore)
    public AudioSource     voiceSourceB;        // Eagle-2 (male, lore)
    public AudioSource     voiceSourceC;        // Eagle-3 (male, banter)
    public AudioSource     voiceSourceD;        // Eagle-4 (female, banter)
    public AudioSource     voiceSourceAlien;    // Alien transmission
    public List<VoiceLine> voiceClips  = new();
    public List<VoiceLine> voiceClipsB = new();
    public List<VoiceLine> voiceClipsC = new();
    public List<VoiceLine> voiceClipsD = new();
    public List<VoiceLine> voiceClipsAlien = new();

    private Dictionary<string, AudioClip> _clips;
    private Dictionary<string, AudioClip> _clipsB;
    private Dictionary<string, AudioClip> _clipsC;
    private Dictionary<string, AudioClip> _clipsD;
    private Dictionary<string, AudioClip> _clipsAlien;

    AudioClip ClipFor(string key, int speaker)
    {
        switch (speaker)
        {
            case 1:
                if (_clipsB == null) { _clipsB = new(); foreach (var v in voiceClipsB) if (v.clip != null) _clipsB
      [v.key] = v.clip; }
                _clipsB.TryGetValue(key, out var b); return b;
            case 2:
                if (_clipsC == null) { _clipsC = new(); foreach (var v in voiceClipsC) if (v.clip != null) _clipsC
      [v.key] = v.clip; }
                _clipsC.TryGetValue(key, out var c); return c;
            case 3:
                if (_clipsD == null) { _clipsD = new(); foreach (var v in voiceClipsD) if (v.clip != null) _clipsD
      [v.key] = v.clip; }
                _clipsD.TryGetValue(key, out var dd); return dd;
            case 4:
                if (_clipsAlien == null) { _clipsAlien = new(); foreach (var v in voiceClipsAlien) if (v.clip != n
      ull) _clipsAlien[v.key] = v.clip; }
                _clipsAlien.TryGetValue(key, out var e); return e;
            default:
                if (_clips == null) { _clips = new(); foreach (var v in voiceClips) if (v.clip != null) _clips[v.k
      ey] = v.clip; }
                _clips.TryGetValue(key, out var d); return d;
        }
    }

    // ?? Static line data ??????????????????????????????????????????????????????

    public static Narrator Instance;

    static readonly Dictionary<string, string> Lines = new Dictionary<string, string>
    {
        { "intro_0",       "Commander here. The dead are rising in Zone Alpha. Hold your ground ? if one reaches y
      ou, it's over." },
        { "intro_1",       "Zone Bravo. Military district. Some of them still wear helmets, so expect heavy resist
      ance." },
        { "intro_2",       "Zone Charlie. This is the last line. Everything they have is coming at you." },
        { "basics",        "Aim for the head ? headshots score more. Press R to reload and G to throw a grenade." 
      },
        { "wave_clear",    "Wave clear. You earned a skill point. Press S any time to spend it in the Skill Store.
      " },
        { "final_wave",    "Final wave. Finish this and the zone is ours." },
        { "ufo",           "Unidentified craft inbound! Shoot it down for bonus points before it gets away." },
        { "alien",         "It dropped something. Alien on the ground ? take it out!" },
        { "helmet",        "Helmets stop bullets. Keep hitting it to knock it off, or buy Armor Pierce in the Skil
      l Store." },
        { "double_damage", "Double Damage active! Your shots hit harder and punch straight through them." },
        { "double_points", "Double Points active! Every kill is worth twice as much ? rack them up while it lasts.
      " },
        { "grenade_crate", "Supply crate coming down. Shoot it to pick up grenades." },
        { "close",         "They're right on top of you! Don't let them reach you!" },
        { "streak",        "Kill streak! Keep your kills coming without a miss and your shots hit harder." },
        { "multi_kill",    "Multi kill! Take down several at once for a big score bonus." },
    };

    // Two-soldier radio intercepts. Each entry is (speakerName, line, speakerB).
    // Played in pairs: Eagle-1 speaks, then Eagle-2 responds.
    // RadioLore[zone] = list of exchanges, each exchange = two lines.
    static readonly RadioExchange[][] RadioLore =
    {
        new[] // Zone Alpha
        {
            new RadioExchange("EAGLE-1", "You seeing this? The whole cemetery is empty. Gates are still locked.",
                              "EAGLE-2", "Copy. Thermal shows movement in the streets. A lot of it."),
            new RadioExchange("EAGLE-1", "First patrol went in two days ago. We've had nothing since.",
                              "EAGLE-2", "Command knows?"),
            new RadioExchange("EAGLE-1", "They know. They're calling it a containment failure.",
                              "EAGLE-2", "Containment of what? Nobody told us there was anything to contain."),
            new RadioExchange("EAGLE-1", "I'm picking up a signal. Low frequency. It pulses when they move.",
                              "EAGLE-2", "Like it's coordinating them?"),
            new RadioExchange("EAGLE-1", "We shot one of those craft down last week. What came out wasn't a pilot.
      ",
                              "EAGLE-2", "What was it?"),
            new RadioExchange("EAGLE-1", "Best guess? A harvester. It wasn't here to fight. It was here to collect
      .",
                              "EAGLE-2", "Collect what exactly."),
            new RadioExchange("EAGLE-1", "Bodies. Fresh ones, old ones ? doesn't seem to matter.",
                              "EAGLE-2", "And then it brings them back. ...Why?"),
            new RadioExchange("EAGLE-1", "Signal traces back to Bravo. Whatever's running this is there.",
                              "EAGLE-2", "Then we push to Bravo. Stay sharp."),
        },
        new[] // Zone Bravo
        {
            new RadioExchange("EAGLE-1", "Four hundred of ours were stationed here. Not one made it out.",
                              "EAGLE-2", "The gates were locked from the inside. They never tried to leave."),
            new RadioExchange("EAGLE-1", "Helmet on that one. That's standard issue. That's one of ours.",
                              "EAGLE-2", "Don't think about it. Just put it down."),
            new RadioExchange("EAGLE-1", "Logs say the ships hovered over the barracks for six minutes.",
                              "EAGLE-2", "Six minutes. That's all it took."),
            new RadioExchange("EAGLE-1", "They're not just taking bodies anymore. They raised soldiers. Armed ones
      .",
                              "EAGLE-2", "They're building a military out of ours."),
            new RadioExchange("EAGLE-1", "It's like they studied us. Took what worked and kept it.",
                              "EAGLE-2", "Training doesn't die with the body. That's what scares me."),
            new RadioExchange("EAGLE-1", "Signal is stronger here but this isn't the source.",
                              "EAGLE-2", "It's being relayed. From Charlie?"),
            new RadioExchange("EAGLE-1", "Has to be. Everything points there.",
                              "EAGLE-2", "Whatever started this is in Charlie. We end it there."),
            new RadioExchange("EAGLE-1", "You ready for this?",
                              "EAGLE-2", "No. Let's go anyway."),
        },
        new[] // Zone Charlie
        {
            new RadioExchange("EAGLE-1", "This is where the first light came down. Ground zero.",
                              "EAGLE-2", "Satellite shows something buried here. Deep. And old."),
            new RadioExchange("EAGLE-1", "It was here before us. Before any of this.",
                              "EAGLE-2", "And the ships came back to wake it up."),
            new RadioExchange("EAGLE-1", "Alpha, Bravo ? none of that was the target.",
                              "EAGLE-2", "They were the harvest. Powering whatever is down there."),
            new RadioExchange("EAGLE-1", "Every body they raised fed the signal. Every one we drop weakens it.",
                              "EAGLE-2", "Then we keep dropping them."),
            new RadioExchange("EAGLE-1", "Signal is breaking up. It knows we're here.",
                              "EAGLE-2", "Good. Let it be scared for once."),
            new RadioExchange("EAGLE-1", "No reinforcements coming. Command confirmed.",
                              "EAGLE-2", "So it's just us."),
            new RadioExchange("EAGLE-1", "Just us.",
                              "EAGLE-2", "Then we make it enough."),
            new RadioExchange("EAGLE-1", "Almost there. Break the last wave and the signal dies.",
                              "EAGLE-2", "Finish it."),
        },
    };

    // Eagle-3 and Eagle-4 banter ? plays randomly, can repeat
    static readonly RadioExchange[] Banter =
    {
        new RadioExchange("EAGLE-3", "Hey Four, what do you call a zombie who can't stop talking?",
                          "EAGLE-4", "A dead ringer for you on a Monday."),
        new RadioExchange("EAGLE-3", "I asked command for a transfer. They said this was the safest posting availa
      ble.",
                          "EAGLE-4", "Whoever told them that is definitely one of them now."),
        new RadioExchange("EAGLE-3", "You know what the good news is about fighting zombies?",
                          "EAGLE-4", "There is no good news, Three."),
        new RadioExchange("EAGLE-3", "No there is. They don't file complaints when you shoot them.",
                          "EAGLE-4", "I'll allow it."),
        new RadioExchange("EAGLE-3", "Four, if I turn, you have to promise to shoot me.",
                          "EAGLE-4", "I was going to do that anyway."),
        new RadioExchange("EAGLE-3", "That's cold.",
                          "EAGLE-4", "You're the one who brought it up."),
        new RadioExchange("EAGLE-3", "I've been thinking. If they're already dead, are we the bad guys here?",
                          "EAGLE-4", "They are actively trying to eat us, Three."),
        new RadioExchange("EAGLE-3", "Right right. Just checking.",
                          "EAGLE-4", "Stop thinking. It doesn't suit you."),
        new RadioExchange("EAGLE-3", "Four, what's your kill count at?",
                          "EAGLE-4", "More than yours."),
        new RadioExchange("EAGLE-3", "That's not a number.",
                          "EAGLE-4", "It's the only number that matters."),
        new RadioExchange("EAGLE-3", "I want hazard pay. Actual hazard pay. Not the kind they promise and forget."
      ,
                          "EAGLE-4", "File the form. Section seven. Undead apocalypse clause."),
        new RadioExchange("EAGLE-3", "There's a form?",
                          "EAGLE-4", "No. Keep shooting."),
        new RadioExchange("EAGLE-3", "Four, on a scale of one to bad, how bad is this?",
                          "EAGLE-4", "We are past the scale, Three. The scale is one of them now."),
        new RadioExchange("EAGLE-3", "Bold of them to attack during my lunch break.",
                          "EAGLE-4", "You haven't had lunch in three days."),
        new RadioExchange("EAGLE-3", "Exactly. Bold.",
                          "EAGLE-4", "Okay that one was actually good."),
        new RadioExchange("EAGLE-3", "You think they were normal people before all this?",
                          "EAGLE-4", "Probably. Makes you think."),
        new RadioExchange("EAGLE-3", "Makes me think I should've called my mum more.",
                          "EAGLE-4", "Call her when this is over."),
        new RadioExchange("EAGLE-3", "Quick hypothetical. Zombie apocalypse, one weapon.",
                          "EAGLE-4", "Three, we are literally in the zombie apocalypse right now."),
        new RadioExchange("EAGLE-3", "Hypothetically.",
                          "EAGLE-4", "The gun I already have. Hypothetically."),
        new RadioExchange("EAGLE-3", "Four, do you think any of them know they're dead?",
                          "EAGLE-4", "I try not to think about that one."),
        new RadioExchange("EAGLE-3", "Same honestly. I brought it up and now I regret it.",
                          "EAGLE-4", "Classic Three."),
    };

    static readonly string[] Encouragement =
    {
        "Nice shooting. Keep it up.",
        "You're doing great out there.",
        "That's the way. Stay sharp.",
        "Good work, soldier. Hold that line.",
        "Outstanding. They don't stand a chance.",
        "Keep your cool. You've got this.",
        "Steady hands. Make every shot count.",
        "Command is impressed. Carry on.",
        "You're holding better than anyone expected.",
        "Don't let up now. Keep them back.",
    };

    // ?? State ?????????????????????????????????????????????????????????????????

    public float charsPerSecond = 45f;
    public float holdSeconds    = 3f;

    [Header("Random encouragement")]
    public float encourageMinGap = 30f;
    public float encourageMaxGap = 60f;
    private float nextEncourageIn;
    private int   lastEncouragement = -1;

    [Header("Eagle-3/4 Banter")]
    public float banterMinGap = 45f;
    public float banterMaxGap = 90f;
    private float nextBanterIn;
    private int   lastBanter = -1;

    [Header("Alien Transmissions")]
    public float alienMinGap = 60f;
    public float alienMaxGap = 120f;
    private float nextAlienIn;
    private int   lastAlien = -1;

    static readonly string[] AlienLines =
    {
        "... zroth vaal ... keth mrox ... nal veth draal ...",
        "... khrr veth naal ... sox moor eth ... kraal ...",
        "... vox eel ... thraan ... mox eel veth ... noor ...",
        "... zzzt ... draal keth ... moor vox ... nal ...",
        "... reth naal vox ... khrr eth sox ... vaal zroth ...",
        "... mrox nal ... keth veth ... thraan draal ... zzzt ...",
        "... vaal khrr ... sox eel ... noor zroth ... mox ...",
        "... eth draal ... nal mrox ... veth keth ... reth ...",
        "... thraan zroth ... moor khrr ... eel vaal ... sox ...",
        "... keth zzzt ... draal nal ... mrox vox ... eth ...",
    };

    private VisualElement panel;
    private Label         textLabel;
    private Label         speakerLabel;

    private readonly Queue<QueuedLine>    queue = new();
    private readonly HashSet<string>      said  = new();
    private bool speaking;
    private Coroutine  speakRoutine;
    private QueuedLine currentLine;
    private bool       hasCurrentLine;

    struct QueuedLine
    {
        public string text;
        public string key;
        public string speaker;
        public int    speakerIndex; // 0=Eagle1, 1=Eagle2, 2=Eagle3, 3=Eagle4
    }

    // ?? Init ??????????????????????????????????????????????????????????????????

    public void Init(VisualElement root)
    {
        if (voiceSource      == null) voiceSource      = GetComponent<AudioSource>();
        if (voiceSource      == null) voiceSource      = gameObject.AddComponent<AudioSource>();
        if (voiceSourceB     == null) voiceSourceB     = gameObject.AddComponent<AudioSource>();
        if (voiceSourceC     == null) voiceSourceC     = gameObject.AddComponent<AudioSource>();
        if (voiceSourceD     == null) voiceSourceD     = gameObject.AddComponent<AudioSource>();
        if (voiceSourceAlien == null) voiceSourceAlien = gameObject.AddComponent<AudioSource>();

        TryWireMixer();
        ApplyLowPassFilter();

        if (voiceClips.Count == 0)
        {
            var map = new Dictionary<string, string>
            {
                { "intro_0", "intro0" }, { "intro_1", "intro1" }, { "intro_2", "intro2" },
                { "basics", "Basics" }, { "wave_clear", "WaveClear" }, { "final_wave", "FinalWave" },
                { "ufo", "UFO" }, { "alien", "alien" }, { "helmet", "helmet" },
                { "double_damage", "DoubleDamage" }, { "double_points", "DoublePoints" }, { "grenade_crate", "Gren
      adeCrate" }, { "close", "Close" },
                { "streak", "KillStreak" }, { "multi_kill", "MultiKill" },
            };
            foreach (var kv in map)
            {
                var clip = Resources.Load<AudioClip>("VoiceOvers/" + kv.Value);
                if (clip != null) voiceClips.Add(new VoiceLine { key = kv.Key, clip = clip });
            }
            for (int i = 0; i < Encouragement.Length; i++)
            {
                var clip = Resources.Load<AudioClip>("VoiceOvers/Encouragement/enc_" + i);
                if (clip != null) voiceClips.Add(new VoiceLine { key = "enc_" + i, clip = clip });
            }
        }

        if (voiceClipsB.Count    == 0) LoadRadioClips();
        if (voiceClipsC.Count    == 0) LoadBanterClips();
        if (voiceClipsAlien.Count == 0) LoadAlienClips();

        panel        = root.Q<VisualElement>("narrator");
        textLabel    = root.Q<Label>("narrator-text");
        speakerLabel = root.Q<Label>("narrator-speaker");

        if (panel == null || textLabel == null) { Debug.LogError("Narrator: narrator panel not found in HUD.uxml")
      ; return; }
        panel.style.display = DisplayStyle.None;
        Instance = this;

        int level = CurrentLevel;
        Say("intro_" + level);
        if (level == 0) Say("basics");

        nextEncourageIn = Random.Range(encourageMinGap, encourageMaxGap);
        nextBanterIn    = Random.Range(banterMinGap, banterMaxGap);
        nextAlienIn     = Random.Range(alienMinGap, alienMaxGap);
    }

    void LoadRadioClips()
    {
        for (int z = 0; z < RadioLore.Length; z++)
            for (int e = 0; e < RadioLore[z].Length; e++)
            {
                var c1 = Resources.Load<AudioClip>("VoiceOvers/Radio/Eagle1_z" + z + "_e" + e);
                var c2 = Resources.Load<AudioClip>("VoiceOvers/Radio/Eagle2_z" + z + "_e" + e);
                if (c1 != null) voiceClips.Add(new VoiceLine  { key = RadioKey(z, e, 1), clip = c1 });
                if (c2 != null) voiceClipsB.Add(new VoiceLine { key = RadioKey(z, e, 2), clip = c2 });
            }
    }

    void LoadBanterClips()
    {
        for (int i = 0; i < Banter.Length; i++)
        {
            var c3 = Resources.Load<AudioClip>("VoiceOvers/Banter/Eagle3_b" + i);
            var c4 = Resources.Load<AudioClip>("VoiceOvers/Banter/Eagle4_b" + i);
            if (c3 != null) voiceClipsC.Add(new VoiceLine { key = "banter_" + i + "a", clip = c3 });
            if (c4 != null) voiceClipsD.Add(new VoiceLine { key = "banter_" + i + "b", clip = c4 });
        }
    }

    void LoadAlienClips()
    {
        for (int i = 0; i < AlienLines.Length; i++)
        {
            var clip = Resources.Load<AudioClip>("VoiceOvers/Alien/alien_t" + i);
            if (clip != null) voiceClipsAlien.Add(new VoiceLine { key = "alien_t" + i, clip = clip });
        }
    }

    static string RadioKey(int zone, int entry, int speaker) =>
        "radio_" + zone + "_" + entry + (speaker == 2 ? "b" : "a");

    // ?? Update ????????????????????????????????????????????????????????????????

    void Update()
    {
        if (panel == null) return;

        if (!speaking && queue.Count > 0)
        {
            speaking = true;
            speakRoutine = StartCoroutine(Speak());
            return;
        }

        if (speaking) return;

        var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
        bool tipsOn = settings == null || settings.commanderTips;

        nextEncourageIn -= Time.deltaTime;
        if (nextEncourageIn <= 0f)
        {
            nextEncourageIn = Random.Range(encourageMinGap, encourageMaxGap);
            if (tipsOn)
            {
                int pick;
                do pick = Random.Range(0, Encouragement.Length);
                while (pick == lastEncouragement);
                lastEncouragement = pick;
                queue.Enqueue(new QueuedLine { text = Encouragement[pick], key = "enc_" + pick, speaker = "CMD", s
      peakerIndex = 0 });
            }
        }

        nextBanterIn -= Time.deltaTime;
        if (nextBanterIn <= 0f)
        {
            nextBanterIn = Random.Range(banterMinGap, banterMaxGap);
            int pick;
            do pick = Random.Range(0, Banter.Length);
            while (pick == lastBanter);
            lastBanter = pick;
            RadioExchange ex = Banter[pick];
            queue.Enqueue(new QueuedLine { text = ex.lineA, key = "banter_" + pick + "a", speaker = ex.speakerA, s
      peakerIndex = 2 });
            queue.Enqueue(new QueuedLine { text = ex.lineB, key = "banter_" + pick + "b", speaker = ex.speakerB, s
      peakerIndex = 3 });
        }

        nextAlienIn -= Time.deltaTime;
        if (nextAlienIn <= 0f)
        {
            nextAlienIn = Random.Range(alienMinGap, alienMaxGap);
            int pick;
            do pick = Random.Range(0, AlienLines.Length);
            while (pick == lastAlien);
            lastAlien = pick;
            queue.Enqueue(new QueuedLine { text = AlienLines[pick], key = "alien_t" + pick, speaker = "?UNKNOWN?",
       speakerIndex = 4 });
        }
    }

    void OnDestroy() { if (Instance == this) Instance = null; }

    // ?? Public API ????????????????????????????????????????????????????????????

    public static void Reset()
    {
        if (Instance == null) return;
        Instance.StopAllCoroutines();
        Instance.queue.Clear();
        Instance.said.Clear();
        Instance.speaking = false;
        Instance.hasCurrentLine = false;
        if (Instance.panel != null) Instance.panel.style.display = DisplayStyle.None;
        foreach (var src in new[] { Instance.voiceSource, Instance.voiceSourceB, Instance.voiceSourceC, Instance.v
      oiceSourceD, Instance.voiceSourceAlien })
            if (src != null) src.Stop();

        int level = CurrentLevel;
        string introKey = "intro_" + level;
        if (Lines.TryGetValue(introKey, out string introLine))
        {
            Instance.said.Add(introKey);
            Instance.queue.Enqueue(new QueuedLine { text = introLine, key = introKey, speaker = "CMD", speakerInde
      x = 0 });
        }
        if (level == 0 && Lines.TryGetValue("basics", out string basicsLine))
        {
            Instance.said.Add("basics");
            Instance.queue.Enqueue(new QueuedLine { text = basicsLine, key = "basics", speaker = "CMD", speakerInd
      ex = 0 });
        }
    }

    public static void Say(string key)
    {
        if (Instance != null) Instance.Enqueue(key);
    }

    // Plays every time it's called: cuts off whatever is being said, then that line is repeated afterwards
    public static void SayNow(string key)
    {
        if (Instance != null) Instance.Interrupt(key);
    }

    void Interrupt(string key)
    {
        var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
        if (settings != null && !settings.commanderTips) return;
        if (!Lines.TryGetValue(key, out string line)) return;

        var pending = new List<QueuedLine>(queue);
        queue.Clear();
        queue.Enqueue(new QueuedLine { text = line, key = key, speaker = "CMD", speakerIndex = 0 });
        if (speaking && hasCurrentLine && currentLine.key != key)
            queue.Enqueue(currentLine);
        foreach (var p in pending)
            if (p.key != key) queue.Enqueue(p);

        if (speaking)
        {
            if (speakRoutine != null) StopCoroutine(speakRoutine);
            foreach (var src in new[] { voiceSource, voiceSourceB, voiceSourceC, voiceSourceD, voiceSourceAlien })
                if (src != null) src.Stop();
            hasCurrentLine = false;
            speaking = false; // Update restarts Speak() with the new queue order
        }
    }

    // waveNumber is 1-based; wave 1 is covered by the zone intro
    // Which zone's voice lines to use. Solo reads GameManager; co-op zones have no GameManager,
    // so they use the co-op manager's Level Index, or the scene name while that manager is
    // still waiting to be started by the network (which is when the intro line is chosen).
    static int CurrentLevel
    {
        get
        {
            if (GameManager.Instance != null) return GameManager.Instance.levelIndex;
#if MULTI_BUILD
            if (MultiGameManager.Instance != null) return MultiGameManager.Instance.levelIndex;
#endif
            string scene = UnityEngine.SceneManagement.SceneManager.GetActiveScene().name;
            if (scene.StartsWith("Game3")) return 2;
            if (scene.StartsWith("Game2")) return 1;
            return 0;
        }
    }

    public static void SayLore(int waveNumber)
    {
        if (Instance == null || Instance.panel == null) return;
        int zone  = CurrentLevel;
        int entry = waveNumber - 2;
        if (zone < 0 || zone >= RadioLore.Length || entry < 0 || entry >= RadioLore[zone].Length) return;

        var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
        if (settings != null && !settings.commanderTips) return;

        string dedupeKey = "radio_" + zone + "_" + entry;
        if (!Instance.said.Add(dedupeKey)) return;

        RadioExchange ex = RadioLore[zone][entry];
        Instance.queue.Enqueue(new QueuedLine { text = ex.lineA, key = RadioKey(zone, entry, 1), speaker = ex.spea
      kerA, speakerIndex = 0 });
        Instance.queue.Enqueue(new QueuedLine { text = ex.lineB, key = RadioKey(zone, entry, 2), speaker = ex.spea
      kerB, speakerIndex = 1 });
    }

    void Enqueue(string key)
    {
        if (said.Contains(key)) return;
        var settings = GameManager.Instance != null ? GameManager.Instance.settings : null;
        if (settings != null && !settings.commanderTips) return;
        if (!Lines.TryGetValue(key, out string line)) return;

        said.Add(key);
        queue.Enqueue(new QueuedLine { text = line, key = key, speaker = "CMD", speakerIndex = 0 });
    }

    // ?? Speak coroutine ???????????????????????????????????????????????????????

    void TryWireMixer()
    {
        if (AudioManager.Instance == null) return;
        var grp = AudioManager.Instance.narratorGroup != null ? AudioManager.Instance.narratorGroup : AudioManager
      .Instance.masterGroup;
        if (grp != null)
            foreach (var src in new[] { voiceSource, voiceSourceB, voiceSourceC, voiceSourceD, voiceSourceAlien })
                if (src != null) src.outputAudioMixerGroup = grp;

        float vol = AudioManager.Instance != null ? AudioManager.Instance.NarratorVolume : 1f;
        ApplyVolume(vol);
    }

    public void ApplyVolume(float volume)
    {
        foreach (var src in new[] { voiceSource, voiceSourceB, voiceSourceC, voiceSourceD, voiceSourceAlien })
            if (src != null) src.volume = volume;
    }

    void ApplyLowPassFilter()
    {
        // All voice sources share this GameObject, so one filter covers them all.
        var lpf = GetComponent<AudioLowPassFilter>();
        if (lpf == null) lpf = gameObject.AddComponent<AudioLowPassFilter>();
        lpf.cutoffFrequency    = 2000f; // darker radio tone
        lpf.lowpassResonanceQ  = 1f;
    }

    // Text follows the voice: it keeps going under the skill store (timeScale 0, audio playing)
    // and stops only when the pause menu also pauses the audio
    static float VoiceDeltaTime() => AudioListener.pause ? 0f : Time.unscaledDeltaTime;

    IEnumerator Speak()
    {
        TryWireMixer();
        speaking = true;
        panel.style.display = DisplayStyle.Flex;

        while (queue.Count > 0)
        {
            QueuedLine ql = queue.Dequeue();
            currentLine = ql;
            hasCurrentLine = true;

            if (speakerLabel != null)
                speakerLabel.text = string.IsNullOrEmpty(ql.speaker) ? "CMD" : ql.speaker;

            AudioClip clip = string.IsNullOrEmpty(ql.key) ? null : ClipFor(ql.key, ql.speakerIndex);
            AudioSource src = ql.speakerIndex switch { 1 => voiceSourceB, 2 => voiceSourceC, 3 => voiceSourceD, 4 
      => voiceSourceAlien, _ => voiceSource };

            if (clip != null && src != null)
            {
                src.clip = clip;
                src.Play();
            }

            float shown = 0f;
            while (shown < ql.text.Length)
            {
                shown += charsPerSecond * VoiceDeltaTime();
                textLabel.text = ql.text.Substring(0, Mathf.Min(ql.text.Length, (int)shown));
                yield return null;
            }
            textLabel.text = ql.text;

            float wait = clip != null ? Mathf.Max(holdSeconds, clip.length) : holdSeconds;
            for (float t = 0f; t < wait; t += VoiceDeltaTime()) yield return null;
            hasCurrentLine = false;
        }

        panel.style.display = DisplayStyle.None;
        speaking = false;
    }

    // ?? Data types ????????????????????????????????????????????????????????????

    struct RadioExchange
    {
        public string speakerA, lineA, speakerB, lineB;
        public RadioExchange(string sa, string la, string sb, string lb)
        { speakerA = sa; lineA = la; speakerB = sb; lineB = lb; }
    }
}`,
      },
    ],
  },
  {
    name: "Settings & Input",
    scripts: [
      {
        id: "Scripts__SettingsDocument",
        path: "Scripts\\SettingsDocument.cs",
        name: "SettingsDocument.cs",
        description: `Large UI Toolkit settings panel: handles graphics quality, resolution, fullscreen mode, V-sync, FOV, mouse sensitivity, aim smoothing, language, and all audio volumes. Reads/writes PlayerPrefs and applies changes immediately.`,
        code: `using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UIElements;

// Attach to a GameObject that has a UIDocument pointing at Settings.uxml.
// Call Open() / Close() from MainMenu or any other menu that needs settings.
[RequireComponent(typeof(UIDocument))]
public class SettingsDocument : MonoBehaviour
{
    [SerializeField] private SystemSettings settings;

    private UIDocument   _doc;
    private VisualElement _overlay;

    // Pages
    private VisualElement _pageAudio, _pageVideo, _pageGameplay, _pageController, _pageControls;
    private const int PageCount = 5;

    // Controls (key rebinding)
    private Button[] _keyButtons;
    private Button   _btnResetKeys;
    private int      _listeningIdx = -1;     // which action is waiting for a key, or -1
    private float    _lastBindTime = -10f;
    private int      _listenStartFrame = -1;

    // Audio
    private Slider _masterSlider, _sfxSlider, _musicSlider, _narratorSlider;
    private Label  _masterLabel,  _sfxLabel,  _musicLabel,  _narratorLabel;

    // Video
    private DropdownField _ddResolution, _ddQuality, _ddFps;
    private Toggle        _togFullscreen, _togVsync;
    private Resolution[]  _resolutions;
    private readonly int[] _fpsOptions = { 30, 60, 120, 144, 240, -1 };

    // Gameplay
    private Toggle _togCameraShake, _togScreenspace, _togCommander, _togAutoSkill;
    private Slider _sldAimCalX, _sldAimCalY;       // the player's own aim adjustment
    private Label  _lblAimCalX, _lblAimCalY;

    // Controller
    private Slider _sldCursorSpeed, _sldDeadzone, _sldAimCurve, _sldAimAccel, _sldAimDecel;
    private Label  _lblCursorSpeed, _lblDeadzone, _lblAimCurve, _lblAimAccel, _lblAimDecel;
    private Toggle _togAimAssist;
    private Slider _sldAimPull, _sldAimEscape;
    private Label  _lblAimPull, _lblAimEscape;

    public static SettingsDocument Instance { get; private set; }

    public bool IsOpen => _overlay != null && _overlay.style.display == DisplayStyle.Flex;

    /// <summary>True while an action is waiting for a key press (Escape then cancels that, not the screen).</summ
      ary>
    public bool IsListening => _listeningIdx >= 0;
    public float LastBindTime => _lastBindTime;

    /// <summary>
    /// Builds the settings screen inside a game scene (the pause menu uses it). Returns null if
    /// the screen's layout can't be loaded. Reuses the HUD's panel settings.
    /// </summary>
    public static SettingsDocument CreateInGame(PanelSettings panelSettings, SystemSettings systemSettings)
    {
        var tree = Resources.Load<VisualTreeAsset>("Settings");
        if (tree == null || panelSettings == null || systemSettings == null) return null;

        var go = new GameObject("SettingsDocument(InGame)");
        go.SetActive(false);                       // set everything before it starts
        var doc = go.AddComponent<UIDocument>();
        doc.panelSettings = panelSettings;
        doc.visualTreeAsset = tree;
        doc.sortingOrder = 500f;                   // above the HUD
        var sd = go.AddComponent<SettingsDocument>();
        sd.settings = systemSettings;
        go.SetActive(true);
        return sd;
    }

    // Controller navigation state
    private VisualElement[][] _pageElements;
    private Button            _btnResetKills;
    private int  _currentPage;
    private int  _focusedIdx;
    private float _navCooldown;
    private const float NavDelay = 0.18f;
    private VisualElement _highlightedElement;

    void Awake()
    {
        Instance = this;
        _doc = GetComponent<UIDocument>();
    }

    void Start()
    {
        settings.Load();
        var root = _doc.rootVisualElement;

        root.panel.visualTree.RegisterCallback<KeyDownEvent>(e =>
        {
            if (e.keyCode == KeyCode.Tab) { e.StopPropagation(); }
        }, TrickleDown.TrickleDown);

        _overlay = root.Q<VisualElement>("settings-overlay");
        _overlay.style.display = DisplayStyle.None;

        _pageAudio      = root.Q<VisualElement>("page-audio");
        _pageVideo      = root.Q<VisualElement>("page-video");
        _pageGameplay   = root.Q<VisualElement>("page-gameplay");
        _pageController = root.Q<VisualElement>("page-controller");
        _pageControls   = root.Q<VisualElement>("page-controls");

        // Tabs
        root.Q<Button>("tab-controls")  .clicked += () => ShowPage(4);
        root.Q<Button>("tab-audio")     .clicked += () => ShowPage(0);
        root.Q<Button>("tab-video")     .clicked += () => ShowPage(1);
        root.Q<Button>("tab-gameplay")  .clicked += () => ShowPage(2);
        root.Q<Button>("tab-controller").clicked += () => ShowPage(3);

        // Audio sliders
        _masterSlider   = root.Q<Slider>("vol-master");
        _sfxSlider      = root.Q<Slider>("vol-sfx");
        _musicSlider    = root.Q<Slider>("vol-music");
        _narratorSlider = root.Q<Slider>("vol-narrator");
        _masterLabel    = root.Q<Label>("vol-master-label");
        _sfxLabel       = root.Q<Label>("vol-sfx-label");
        _musicLabel     = root.Q<Label>("vol-music-label");
        _narratorLabel  = root.Q<Label>("vol-narrator-label");

        _masterSlider  .RegisterValueChangedCallback(e => { AudioManager.Instance?.SetVolume(e.newValue);         
      SetLabel(_masterLabel,   "Master",  e.newValue); settings.masterVolume   = e.newValue; settings.Save(); });
        _sfxSlider     .RegisterValueChangedCallback(e => { AudioManager.Instance?.SetSfxVolume(e.newValue);     S
      etLabel(_sfxLabel,      "SFX",     e.newValue); settings.sfxVolume      = e.newValue; settings.Save(); });
        _musicSlider   .RegisterValueChangedCallback(e => { AudioManager.Instance?.SetMusicVolume(e.newValue);   S
      etLabel(_musicLabel,    "Music",   e.newValue); settings.musicVolume    = e.newValue; settings.Save(); });
        _narratorSlider.RegisterValueChangedCallback(e => { AudioManager.Instance?.SetNarratorVolume(e.newValue);S
      etLabel(_narratorLabel, "Speech",  e.newValue); settings.narratorVolume = e.newValue; settings.Save(); });

        // Video
        _ddResolution  = root.Q<DropdownField>("dd-resolution");
        _ddQuality     = root.Q<DropdownField>("dd-quality");
        _ddFps         = root.Q<DropdownField>("dd-fps");
        _togFullscreen = root.Q<Toggle>("tog-fullscreen");
        _togVsync      = root.Q<Toggle>("tog-vsync");

        BuildResolutionDropdown();
        BuildQualityDropdown();
        BuildFpsDropdown();

        _ddResolution .RegisterValueChangedCallback(e => OnResolutionChanged(_ddResolution.index));
        _ddQuality    .RegisterValueChangedCallback(e => OnQualityChanged(_ddQuality.index));
        _ddFps        .RegisterValueChangedCallback(e => OnFpsChanged(_ddFps.index));
        _togFullscreen.RegisterValueChangedCallback(e => { settings.fullscreen = e.newValue; Screen.fullScreen = e
      .newValue; settings.Save(); });
        _togVsync     .RegisterValueChangedCallback(e => { settings.vsync = e.newValue; QualitySettings.vSyncCount
       = e.newValue ? 1 : 0; Application.targetFrameRate = e.newValue ? -1 : settings.targetFrameRate; _ddFps.SetEnabled
      (!e.newValue); settings.Save(); });

        // Gameplay
        _togCameraShake  = root.Q<Toggle>("tog-camera-shake");
        _togScreenspace  = root.Q<Toggle>("tog-screenspace");
        _togCommander    = root.Q<Toggle>("tog-commander");
        _togAutoSkill    = root.Q<Toggle>("tog-auto-skill");

        _togCameraShake .RegisterValueChangedCallback(e => { settings.cameraShake       = e.newValue; settings.Sav
      e(); });
        _togScreenspace .RegisterValueChangedCallback(e => { settings.screenspaceReticle = e.newValue; settings.Sa
      ve(); FindFirstObjectByType<AimReticle>()?.SetScreenspaceMode(e.newValue); });
        _togCommander   .RegisterValueChangedCallback(e => { settings.commanderTips      = e.newValue; settings.Sa
      ve(); });
        _togAutoSkill   .RegisterValueChangedCallback(e => { settings.autoOpenSkillStore = e.newValue; settings.Sa
      ve(); });

        _sldAimCalX = root.Q<Slider>("sld-aim-cal-x");
        _sldAimCalY = root.Q<Slider>("sld-aim-cal-y");
        _lblAimCalX = root.Q<Label>("lbl-aim-cal-x");
        _lblAimCalY = root.Q<Label>("lbl-aim-cal-y");
        _sldAimCalX.RegisterValueChangedCallback(e => { AimCalibration.Set(e.newValue, _sldAimCalY.value); Refresh
      AimCalLabels(); });
        _sldAimCalY.RegisterValueChangedCallback(e => { AimCalibration.Set(_sldAimCalX.value, e.newValue); Refresh
      AimCalLabels(); });

        _btnResetKills = root.Q<Button>("btn-reset-kills");
        _btnResetKills.clicked += () => { PlayerPrefs.SetInt("Skill_TotalKills", 0); PlayerPrefs.Save(); PlayerSki
      ll.Instance?.ResetKills(); };

        // Controller
        _sldCursorSpeed = root.Q<Slider>("sld-cursor-speed");
        _sldDeadzone    = root.Q<Slider>("sld-deadzone");
        _sldAimCurve    = root.Q<Slider>("sld-aim-curve");
        _sldAimAccel    = root.Q<Slider>("sld-aim-accel");
        _sldAimDecel    = root.Q<Slider>("sld-aim-decel");
        _lblCursorSpeed = root.Q<Label>("lbl-cursor-speed");
        _lblDeadzone    = root.Q<Label>("lbl-deadzone");
        _lblAimCurve    = root.Q<Label>("lbl-aim-curve");
        _lblAimAccel    = root.Q<Label>("lbl-aim-accel");
        _lblAimDecel    = root.Q<Label>("lbl-aim-decel");

        _sldCursorSpeed.RegisterValueChangedCallback(e => { settings.controllerCursorSpeed = e.newValue; if (Playe
      rInput.Instance != null) PlayerInput.Instance.cursorSpeed     = e.newValue; SetPctLabel(_lblCursorSpeed, "Cursor S
      peed", e.newValue, 200f, 6000f); settings.Save(); });
        _sldDeadzone   .RegisterValueChangedCallback(e => { settings.controllerDeadzone    = e.newValue; if (Playe
      rInput.Instance != null) PlayerInput.Instance.deadzone         = e.newValue; SetPctLabel(_lblDeadzone,    "Deadzon
      e",     e.newValue, 0.05f, 0.5f);  settings.Save(); });
        _sldAimCurve   .RegisterValueChangedCallback(e => { settings.controllerAimCurve    = e.newValue; if (Playe
      rInput.Instance != null) PlayerInput.Instance.aimCurve         = e.newValue; SetPctLabel(_lblAimCurve,    "Aim Cur
      ve",    e.newValue, 1f, 3f);       settings.Save(); });
        _sldAimAccel   .RegisterValueChangedCallback(e => { settings.controllerAimAccel    = e.newValue; if (Playe
      rInput.Instance != null) PlayerInput.Instance.aimAcceleration  = e.newValue; SetPctLabel(_lblAimAccel,    "Aim Sna
      p",    e.newValue, 1f, 50f);      settings.Save(); });
        _sldAimDecel   .RegisterValueChangedCallback(e => { settings.controllerAimDecel    = e.newValue; if (Playe
      rInput.Instance != null) PlayerInput.Instance.aimDeceleration  = e.newValue; SetPctLabel(_lblAimDecel,    "Aim Sto
      p",    e.newValue, 1f, 50f);      settings.Save(); });

        _togAimAssist = root.Q<Toggle>("tog-aim-assist");
        _togAimAssist.RegisterValueChangedCallback(e => { settings.controllerAimAssist = e.newValue; if (PlayerInp
      ut.Instance != null) PlayerInput.Instance.aimAssist = e.newValue; settings.Save(); });

        _sldAimPull = root.Q<Slider>("sld-aim-pull");
        _lblAimPull = root.Q<Label>("lbl-aim-pull");
        _sldAimPull.RegisterValueChangedCallback(e => { settings.controllerAimPull = e.newValue; if (PlayerInput.I
      nstance != null) PlayerInput.Instance.aimPull = e.newValue; SetPctLabel(_lblAimPull, "Aim Pull", e.newValue, 0f, 1
      f); settings.Save(); });

        _sldAimEscape = root.Q<Slider>("sld-aim-escape");
        _lblAimEscape = root.Q<Label>("lbl-aim-escape");
        _sldAimEscape.RegisterValueChangedCallback(e => { settings.controllerAimEscape = e.newValue; if (PlayerInp
      ut.Instance != null) PlayerInput.Instance.aimEscapeThreshold = e.newValue; SetPctLabel(_lblAimEscape, "Escape Sens
      itivity", e.newValue, -1f, 1f); settings.Save(); });

        root.Q<Button>("btn-back").clicked += Close;

        BuildControlsPage();

        RefreshAll();

        // Build ordered element lists for controller navigation (populated after all queries)
        _pageElements = new VisualElement[][]
        {
            new VisualElement[] { _masterSlider, _sfxSlider, _musicSlider, _narratorSlider },
            new VisualElement[] { _togFullscreen, _togVsync, _ddResolution, _ddQuality, _ddFps },
            new VisualElement[] { _togCameraShake, _togScreenspace, _togCommander, _togAutoSkill, _sldAimCalX, _sl
      dAimCalY, _btnResetKills },
            new VisualElement[] { _sldCursorSpeed, _sldDeadzone, _sldAimCurve, _sldAimAccel, _sldAimDecel, _togAim
      Assist, _sldAimPull, _sldAimEscape },
            ControlsElements(),
        };
    }

    // ?? Controls page (key rebinding) ?????????????????????????????????????????

    void BuildControlsPage()
    {
        var hint = new Label("Two inputs per action. Click one, then press a key or mouse button.  Esc cancels, Ba
      ckspace clears.  An input already in use swaps with it.");
        hint.AddToClassList("settings-row-label");
        hint.style.whiteSpace = WhiteSpace.Normal;
        _pageControls.Add(hint);

        _keyButtons = new Button[KeyBindings.Names.Length * KeyBindings.Slots];
        for (int a = 0; a < KeyBindings.Names.Length; a++)
        {
            var row = new VisualElement();
            row.AddToClassList("settings-row");
            row.style.marginTop = 6;

            var label = new Label(KeyBindings.Names[a]);
            label.AddToClassList("settings-row-label");
            label.AddToClassList("settings-row-label--inline");
            row.Add(label);

            for (int s = 0; s < KeyBindings.Slots; s++)
            {
                int idx = a * KeyBindings.Slots + s;
                var btn = new Button(() => BeginListening(idx));
                btn.AddToClassList("settings-btn");
                btn.style.marginTop = 0;
                btn.style.marginLeft = 6;
                btn.style.width = 130;
                btn.style.height = 30;
                btn.style.backgroundColor = new Color(1f, 1f, 1f, 0.12f);
                btn.style.color = new Color(1f, 0.86f, 0.31f);
                row.Add(btn);
                _keyButtons[idx] = btn;
            }
            _pageControls.Add(row);
        }

        _btnResetKeys = new Button(ResetKeys) { text = "RESET KEYS TO DEFAULT" };
        _btnResetKeys.AddToClassList("settings-btn");
        _btnResetKeys.AddToClassList("settings-btn--danger");
        _btnResetKeys.style.marginTop = 16;
        _pageControls.Add(_btnResetKeys);

        RefreshKeyLabels();
    }

    VisualElement[] ControlsElements()
    {
        var list = new List<VisualElement>(_keyButtons);
        list.Add(_btnResetKeys);
        return list.ToArray();
    }

    void RefreshKeyLabels()
    {
        if (_keyButtons == null) return;
        for (int i = 0; i < _keyButtons.Length; i++)
            _keyButtons[i].text = i == _listeningIdx
                ? "PRESS A KEY..."
                : KeyBindings.Label(KeyBindings.Get((GameAction)(i / KeyBindings.Slots), i % KeyBindings.Slots));
    }

    void BeginListening(int idx)
    {
        // A key just bound can also "click" the focused button; don't start again from that
        if (Time.unscaledTime - _lastBindTime < 0.25f) return;
        _listeningIdx = idx;
        _listenStartFrame = Time.frameCount;
        RefreshKeyLabels();
    }

    void ResetKeys()
    {
        KeyBindings.ResetAll();
        _listeningIdx = -1;
        RefreshKeyLabels();
    }

    // While an action waits for a key, nothing else in the menu reacts
    void UpdateListening()
    {
        // The click that started listening must not also be taken as the new input
        if (Time.frameCount <= _listenStartFrame) return;

        var action = (GameAction)(_listeningIdx / KeyBindings.Slots);
        int slot = _listeningIdx % KeyBindings.Slots;

        if (Input.GetKeyDown(KeyCode.Escape))
        {
            FinishListening();
            return;
        }
        if (Input.GetKeyDown(KeyCode.Backspace))
        {
            KeyBindings.Clear(action, slot);
            FinishListening();
            return;
        }
        foreach (var k in KeyBindings.Bindable())
        {
            if (!Input.GetKeyDown(k)) continue;
            KeyBindings.Set(action, slot, k);
            FinishListening();
            return;
        }
    }

    void FinishListening()
    {
        _listeningIdx = -1;
        _lastBindTime = Time.unscaledTime;
        RefreshKeyLabels();
    }

    // ?? Open / Close ??????????????????????????????????????????????????????????

    public void Open()
    {
        RefreshAll();
        _listeningIdx = -1;
        RefreshKeyLabels();
        _overlay.style.display = DisplayStyle.Flex;
        _focusedIdx = 0;
        ShowPage(0); // also calls FocusCurrentElement
    }

    public void Close()
    {
        settings.Save();
        _listeningIdx = -1;
        _overlay.style.display = DisplayStyle.None;
        _highlightedElement?.RemoveFromClassList("controller-focused");
        _highlightedElement = null;
    }

    // ?? Tab switching ?????????????????????????????????????????????????????????

    void ShowPage(int index)
    {
        _currentPage = index;
        _focusedIdx  = 0;

        _pageAudio     .EnableInClassList("settings-page--hidden", index != 0);
        _pageVideo     .EnableInClassList("settings-page--hidden", index != 1);
        _pageGameplay  .EnableInClassList("settings-page--hidden", index != 2);
        _pageController.EnableInClassList("settings-page--hidden", index != 3);
        _pageControls  .EnableInClassList("settings-page--hidden", index != 4);
        _listeningIdx = -1;
        RefreshKeyLabels();

        var root = _doc.rootVisualElement;
        string[] tabNames = { "tab-audio", "tab-video", "tab-gameplay", "tab-controller", "tab-controls" };
        for (int i = 0; i < tabNames.Length; i++)
            root.Q<Button>(tabNames[i]).EnableInClassList("tab-btn--active", i == index);

        FocusCurrentElement();
    }

    // ?? Controller navigation ?????????????????????????????????????????????????

    void Update()
    {
        if (!IsOpen) return;

        if (_listeningIdx >= 0) { UpdateListening(); return; }

        _navCooldown -= Time.unscaledDeltaTime;

        // B = close
        if (Input.GetKeyDown(KeyCode.JoystickButton1)) { Close(); return; }

        // LB / RB = previous / next tab
        if (Input.GetKeyDown(KeyCode.JoystickButton4)) ShowPage((_currentPage + PageCount - 1) % PageCount);
        if (Input.GetKeyDown(KeyCode.JoystickButton5)) ShowPage((_currentPage + 1) % PageCount);

        // If something other than our highlighted element has focus (e.g. a dropdown popup),
        // back off entirely so we don't steal focus and close the popup
        var focused = _doc.rootVisualElement.focusController.focusedElement;
        bool popupOpen = focused != null && focused != _highlightedElement;
        if (popupOpen) return;

        // Left stick + D-pad (DpadX/DpadY are axes 5/6 added to InputManager)
        float vert  = Input.GetAxisRaw("Vertical");
        float horiz = Input.GetAxisRaw("Horizontal");
        float dpadY = DpadV();
        float dpadX = DpadH();
        if (Mathf.Abs(dpadY) > 0.5f) vert  = dpadY;
        if (Mathf.Abs(dpadX) > 0.5f) horiz = dpadX;

        bool anyInput = Mathf.Abs(vert) > 0.5f || Mathf.Abs(horiz) > 0.5f;

        // First directional input after mouse click restores focus instead of moving
        if (anyInput && _highlightedElement == null)
        {
            FocusCurrentElement();
            _navCooldown = NavDelay;
            return;
        }

        if (_navCooldown > 0f) return;

        if (vert > 0.5f)       { MoveFocus(-1); _navCooldown = NavDelay; }
        else if (vert < -0.5f) { MoveFocus( 1); _navCooldown = NavDelay; }

        if (horiz > 0.5f)       { AdjustFocused( 1); _navCooldown = NavDelay; }
        else if (horiz < -0.5f) { AdjustFocused(-1); _navCooldown = NavDelay; }

        // A = activate (toggle or button ? dropdowns cycle with left/right, no popup)
        if (Input.GetKeyDown(KeyCode.JoystickButton0)) ActivateFocused();
    }

    void MoveFocus(int dir)
    {
        if (_pageElements == null || _currentPage >= _pageElements.Length) return;
        var page = _pageElements[_currentPage];
        _focusedIdx = (_focusedIdx + dir + page.Length) % page.Length;
        FocusCurrentElement();
    }

    void FocusCurrentElement()
    {
        if (_pageElements == null || _currentPage >= _pageElements.Length) return;
        var page = _pageElements[_currentPage];
        if (_focusedIdx >= page.Length) _focusedIdx = 0;

        // Move the highlight class to the new element
        _highlightedElement?.RemoveFromClassList("controller-focused");
        _highlightedElement = page[_focusedIdx];
        _highlightedElement?.AddToClassList("controller-focused");
        _highlightedElement?.Focus();
    }

    void AdjustFocused(int dir)
    {
        if (_pageElements == null || _currentPage >= _pageElements.Length) return;
        var el = _pageElements[_currentPage][_focusedIdx];

        if (el is Slider sld)
        {
            float step = (sld.highValue - sld.lowValue) * 0.05f;
            sld.value = Mathf.Clamp(sld.value + dir * step, sld.lowValue, sld.highValue);
        }
        else if (el is DropdownField dd)
        {
            int next = (dd.index + dir + dd.choices.Count) % dd.choices.Count;
            dd.index = next;
        }
        else if (el is Toggle tog)
        {
            tog.value = !tog.value;
        }
    }

    void ActivateFocused()
    {
        if (_pageElements == null || _currentPage >= _pageElements.Length) return;
        var el = _pageElements[_currentPage][_focusedIdx];

        if (el is Toggle tog)         tog.value = !tog.value;
        else if (_keyButtons != null && el is Button kb && System.Array.IndexOf(_keyButtons, kb) >= 0)
            BeginListening(System.Array.IndexOf(_keyButtons, kb));
        else if (el == _btnResetKeys) ResetKeys();
        else if (el is Button btn)    btn.SendEvent(new UnityEngine.UIElements.ClickEvent());
        // DropdownField: A does nothing ? use left/right to cycle values without opening the popup
    }

    // ?? Refresh all UI from settings ??????????????????????????????????????????

    void RefreshAll()
    {
        _masterSlider  .SetValueWithoutNotify(settings.masterVolume);
        _sfxSlider     .SetValueWithoutNotify(settings.sfxVolume);
        _musicSlider   .SetValueWithoutNotify(settings.musicVolume);
        _narratorSlider.SetValueWithoutNotify(settings.narratorVolume);
        SetLabel(_masterLabel,   "Master", settings.masterVolume);
        SetLabel(_sfxLabel,      "SFX",    settings.sfxVolume);
        SetLabel(_musicLabel,    "Music",  settings.musicVolume);
        SetLabel(_narratorLabel, "Speech", settings.narratorVolume);

        _togFullscreen.SetValueWithoutNotify(settings.fullscreen);
        _togVsync     .SetValueWithoutNotify(settings.vsync);
        _ddFps        .SetEnabled(!settings.vsync);

        _togCameraShake .SetValueWithoutNotify(settings.cameraShake);
        _togScreenspace .SetValueWithoutNotify(settings.screenspaceReticle);
        _togCommander   .SetValueWithoutNotify(settings.commanderTips);
        _togAutoSkill   .SetValueWithoutNotify(settings.autoOpenSkillStore);
        _sldAimCalX.SetValueWithoutNotify(AimCalibration.X);
        _sldAimCalY.SetValueWithoutNotify(AimCalibration.Y);
        RefreshAimCalLabels();

        _togAimAssist  .SetValueWithoutNotify(settings.controllerAimAssist);
        _sldAimPull    .SetValueWithoutNotify(settings.controllerAimPull);
        _sldCursorSpeed.SetValueWithoutNotify(settings.controllerCursorSpeed);
        _sldDeadzone   .SetValueWithoutNotify(settings.controllerDeadzone);
        _sldAimCurve   .SetValueWithoutNotify(settings.controllerAimCurve);
        _sldAimAccel   .SetValueWithoutNotify(settings.controllerAimAccel);
        _sldAimDecel   .SetValueWithoutNotify(settings.controllerAimDecel);
        SetPctLabel(_lblCursorSpeed, "Cursor Speed", settings.controllerCursorSpeed, 200f, 6000f);
        SetPctLabel(_lblDeadzone,    "Deadzone",     settings.controllerDeadzone,    0.05f, 0.5f);
        SetPctLabel(_lblAimCurve,    "Aim Curve",    settings.controllerAimCurve,    1f, 3f);
        SetPctLabel(_lblAimAccel,    "Aim Snap",    settings.controllerAimAccel,    1f, 50f);
        SetPctLabel(_lblAimDecel,    "Aim Stop",    settings.controllerAimDecel,    1f, 50f);
        SetPctLabel(_lblAimPull,     "Aim Pull",           settings.controllerAimPull,   0f,  1f);
        _sldAimEscape.SetValueWithoutNotify(settings.controllerAimEscape);
        SetPctLabel(_lblAimEscape,   "Escape Sensitivity", settings.controllerAimEscape, -1f, 1f);
    }

    // ?? Dropdown builders ?????????????????????????????????????????????????????

    void BuildResolutionDropdown()
    {
        _resolutions = AspectLock.Resolutions();
        var opts = new List<string>();
        int cur = 0;
        for (int i = 0; i < _resolutions.Length; i++)
        {
            var r = _resolutions[i];
            opts.Add($"{r.width} x {r.height} @ {r.refreshRateRatio.value:F0}Hz");
            if (i == settings.resolutionIndex) cur = i;
        }
        _ddResolution.choices = opts;
        _ddResolution.index   = cur;
    }

    void BuildQualityDropdown()
    {
        _ddQuality.choices = new List<string>(QualitySettings.names);
        _ddQuality.index   = settings.qualityIndex;
    }

    void BuildFpsDropdown()
    {
        var opts = new List<string>();
        int cur = 0;
        for (int i = 0; i < _fpsOptions.Length; i++)
        {
            opts.Add(_fpsOptions[i] == -1 ? "Unlimited" : $"{_fpsOptions[i]} FPS");
            if (_fpsOptions[i] == settings.targetFrameRate) cur = i;
        }
        _ddFps.choices = opts;
        _ddFps.index   = cur;
    }

    // ?? Dropdown callbacks ????????????????????????????????????????????????????

    void OnResolutionChanged(int i)
    {
        if (i < 0 || i >= _resolutions.Length) return;
        settings.resolutionIndex = i;
        var r = _resolutions[i];
        Screen.SetResolution(r.width, r.height, settings.fullscreen ? FullScreenMode.FullScreenWindow : FullScreen
      Mode.Windowed);
        settings.Save();
    }

    void OnQualityChanged(int i)
    {
        settings.qualityIndex = i;
        QualitySettings.SetQualityLevel(i);
        settings.Save();
    }

    void OnFpsChanged(int i)
    {
        if (i < 0 || i >= _fpsOptions.Length) return;
        settings.targetFrameRate = _fpsOptions[i];
        Application.targetFrameRate = _fpsOptions[i];
        settings.Save();
    }

    // ?? Label helpers ?????????????????????????????????????????????????????????

    void RefreshAimCalLabels()
    {
        // Percent of the screen, one decimal, 0.0 = no adjustment
        _lblAimCalX.text = "Aim Left/Right: " + (_sldAimCalX.value * 100f).ToString("+0.0;-0.0;0.0");
        _lblAimCalY.text = "Aim Up/Down: "    + (_sldAimCalY.value * 100f).ToString("+0.0;-0.0;0.0");
    }

    static void SetLabel(Label lbl, string name, float value)
    {
        if (lbl != null) lbl.text = $"{name}: {Mathf.RoundToInt(value * 100f)}%";
    }

    static void SetPctLabel(Label lbl, string name, float value, float min, float max)
    {
        if (lbl != null) lbl.text = $"{name}: {Mathf.RoundToInt((value - min) / (max - min) * 100f)}%";
    }

    static float SafeAxis(string name)
    {
        try   { return Input.GetAxisRaw(name); }
        catch { return 0f; }
    }

    static float DpadH()
    {
        float v = SafeAxis("DpadX");
        if (Mathf.Abs(v) > 0.3f) return v;
        if (Input.GetKey(KeyCode.JoystickButton13)) return  1f;
        if (Input.GetKey(KeyCode.JoystickButton12)) return -1f;
        return 0f;
    }

    static float DpadV()
    {
        float v = SafeAxis("DpadY");
        if (Mathf.Abs(v) > 0.3f) return v;
        if (Input.GetKey(KeyCode.JoystickButton10)) return  1f;
        if (Input.GetKey(KeyCode.JoystickButton11)) return -1f;
        return 0f;
    }

    void OnDestroy() { if (Instance == this) Instance = null; }
}`,
      },
      {
        id: "Scripts__SettingsMenu",
        path: "Scripts\\SettingsMenu.cs",
        name: "SettingsMenu.cs",
        description: `Legacy UGUI settings menu (kept for the main-menu scene which still uses UGUI). Covers audio and display options, delegates to AudioManager and AspectLock.`,
        code: `using System.Collections.Generic;
using UnityEngine;
using UnityEngine.UI;
using UnityEngine.EventSystems;
using TMPro;

public class SettingsMenu : MonoBehaviour
{
    [SerializeField] private SystemSettings settings;
    

    [Header("Panel")]
    [SerializeField] private GameObject settingsPanel;
    [Tooltip("The button focus returns to when settings closes (e.g. the Settings button in the main menu)")]
    [SerializeField] private Button returnFocusButton;
    [SerializeField] private Button defaultSelectedButton; // Add this

    [Header("Audio")]
    [SerializeField] private Slider masterSlider;
    [SerializeField] private Slider sfxSlider;
    [SerializeField] private Slider musicSlider;
    [SerializeField] private TextMeshProUGUI masterLabel;
    [SerializeField] private TextMeshProUGUI sfxLabel;
    [SerializeField] private TextMeshProUGUI musicLabel;

    [Header("Video")]
    [SerializeField] private TMP_Dropdown resolutionDropdown;
    [SerializeField] private TMP_Dropdown qualityDropdown;
    [SerializeField] private TMP_Dropdown fpsDropdown;
    [SerializeField] private Toggle fullscreenToggle;
    [SerializeField] private Toggle vsyncToggle;

    [Header("Gameplay")]
    [SerializeField] private Toggle cameraShakeToggle;
    [SerializeField] private Toggle hardcoreAimToggle;
    [SerializeField] private Toggle screenspaceReticleToggle;
    [SerializeField] private Button resetKillsButton;

    [Header("Controller")]
    [SerializeField] private Slider cursorSpeedSlider;
    [SerializeField] private Slider deadzoneSlider;
    [SerializeField] private TextMeshProUGUI cursorSpeedLabel;
    [SerializeField] private TextMeshProUGUI deadzoneLabel;

    // Cache available resolutions so we can apply the right one by index
    private Resolution[] availableResolutions;

    // FPS options shown in the dropdown (-1 = unlimited)
    private readonly int[] fpsOptions = { 30, 60, 120, 144, 240, -1 };

    // -------------------------------------------------------
    // Lifecycle
    // -------------------------------------------------------

    void Start()
    {
        settings.Load();

        BuildResolutionDropdown();
        BuildQualityDropdown();
        BuildFpsDropdown();

        RefreshAllUI();
        RegisterListeners();

        settingsPanel.SetActive(false);
    }

    // -------------------------------------------------------
    // Open / Close
    // -------------------------------------------------------

    public void OpenSettings()
    {
        if (defaultSelectedButton != null)
        {
            EventSystem.current.SetSelectedGameObject(defaultSelectedButton.gameObject);
        }
        settingsPanel.SetActive(true);
    }

    public void CloseSettings()
    {
        settings.Save();
        settingsPanel.SetActive(false);

        // Restore controller focus to the menu button that opened settings
        if (returnFocusButton != null)
            EventSystem.current.SetSelectedGameObject(returnFocusButton.gameObject);
    }

    // -------------------------------------------------------
    // Build dropdowns from Unity's runtime data
    // -------------------------------------------------------

    private void BuildResolutionDropdown()
    {
        availableResolutions = AspectLock.Resolutions();

        resolutionDropdown.ClearOptions();

        var options = new List<string>();
        int currentIndex = 0;

        for (int i = 0; i < availableResolutions.Length; i++)
        {
            Resolution r = availableResolutions[i];
            options.Add($"{r.width} x {r.height} @ {r.refreshRateRatio.value:F0}Hz");

            // Match saved index, fallback to current screen resolution
            if (i == settings.resolutionIndex)
                currentIndex = i;
        }

        resolutionDropdown.AddOptions(options);
        resolutionDropdown.value = currentIndex;
        resolutionDropdown.RefreshShownValue();
    }

    private void BuildQualityDropdown()
    {
        qualityDropdown.ClearOptions();
        qualityDropdown.AddOptions(new List<string>(QualitySettings.names));
        qualityDropdown.value = settings.qualityIndex;
        qualityDropdown.RefreshShownValue();
    }

    private void BuildFpsDropdown()
    {
        fpsDropdown.ClearOptions();

        var options = new List<string>();
        int currentIndex = 0;

        for (int i = 0; i < fpsOptions.Length; i++)
        {
            options.Add(fpsOptions[i] == -1 ? "Unlimited" : $"{fpsOptions[i]} FPS");

            if (fpsOptions[i] == settings.targetFrameRate)
                currentIndex = i;
        }

        fpsDropdown.AddOptions(options);
        fpsDropdown.value = currentIndex;
        fpsDropdown.RefreshShownValue();
    }

    // -------------------------------------------------------
    // Sync all UI elements to current settings values
    // -------------------------------------------------------

    private void RefreshAllUI()
    {
        // Audio
        masterSlider.value = settings.masterVolume;
        sfxSlider.value = settings.sfxVolume;
        musicSlider.value = settings.musicVolume;
        UpdateLabel(masterLabel, "Master", settings.masterVolume);
        UpdateLabel(sfxLabel, "SFX", settings.sfxVolume);
        UpdateLabel(musicLabel, "Music", settings.musicVolume);

        // Controller
        if (cursorSpeedSlider != null)
        {
            cursorSpeedSlider.minValue = 200f;
            cursorSpeedSlider.maxValue = 6000f;
            cursorSpeedSlider.value = settings.controllerCursorSpeed;
            UpdateControllerLabel(cursorSpeedLabel, "Cursor Speed", settings.controllerCursorSpeed, 200f, 6000f);
        }
        if (deadzoneSlider != null)
        {
            deadzoneSlider.minValue = 0.05f;
            deadzoneSlider.maxValue = 0.5f;
            deadzoneSlider.value = settings.controllerDeadzone;
            UpdateControllerLabel(deadzoneLabel, "Deadzone", settings.controllerDeadzone, 0.05f, 0.5f);
        }

        // Gameplay
        if (cameraShakeToggle        != null) cameraShakeToggle.isOn        = settings.cameraShake;
        if (hardcoreAimToggle        != null) hardcoreAimToggle.isOn        = settings.hardcoreAim;
        if (screenspaceReticleToggle != null) screenspaceReticleToggle.isOn = settings.screenspaceReticle;

        // Video
        fullscreenToggle.isOn = settings.fullscreen;
        vsyncToggle.isOn = settings.vsync;

        // Disable FPS dropdown when vsync is on (vsync controls framerate)
        fpsDropdown.interactable = !settings.vsync;
    }

    // -------------------------------------------------------
    // Register all UI listeners
    // -------------------------------------------------------

    private void RegisterListeners()
    {
        // Audio
        masterSlider.onValueChanged.AddListener(OnMasterVolumeChanged);
        sfxSlider.onValueChanged.AddListener(OnSfxVolumeChanged);
        musicSlider.onValueChanged.AddListener(OnMusicVolumeChanged);

        // Controller
        if (cursorSpeedSlider != null) cursorSpeedSlider.onValueChanged.AddListener(OnCursorSpeedChanged);
        if (deadzoneSlider    != null) deadzoneSlider.onValueChanged.AddListener(OnDeadzoneChanged);

        // Gameplay
        if (cameraShakeToggle        != null) cameraShakeToggle.onValueChanged.AddListener(OnCameraShakeChanged);
        if (hardcoreAimToggle        != null) hardcoreAimToggle.onValueChanged.AddListener(OnHardcoreAimChanged);
        if (screenspaceReticleToggle != null) screenspaceReticleToggle.onValueChanged.AddListener(OnScreenspaceRet
      icleChanged);
        if (resetKillsButton         != null) resetKillsButton.onClick.AddListener(OnResetKillsClicked);

        // Video
        resolutionDropdown.onValueChanged.AddListener(OnResolutionChanged);
        qualityDropdown.onValueChanged.AddListener(OnQualityChanged);
        fpsDropdown.onValueChanged.AddListener(OnFpsChanged);
        fullscreenToggle.onValueChanged.AddListener(OnFullscreenChanged);
        vsyncToggle.onValueChanged.AddListener(OnVsyncChanged);
    }

    // -------------------------------------------------------
    // Callbacks ? update settings & apply immediately
    // -------------------------------------------------------

    private void OnMasterVolumeChanged(float value)
    {
        settings.masterVolume = value;
        if (AudioManager.Instance != null) AudioManager.Instance.SetVolume(value);
        UpdateLabel(masterLabel, "Master", value);
    }

    private void OnSfxVolumeChanged(float value)
    {
        settings.sfxVolume = value;
        if (AudioManager.Instance != null) AudioManager.Instance.SetSfxVolume(value);
        UpdateLabel(sfxLabel, "SFX", value);
    }

    private void OnMusicVolumeChanged(float value)
    {
        settings.musicVolume = value;
        if (AudioManager.Instance != null) AudioManager.Instance.SetMusicVolume(value);
        UpdateLabel(musicLabel, "Music", value);
    }

    private void OnResolutionChanged(int index)
    {
        settings.resolutionIndex = index;
        Resolution r = availableResolutions[index];
        Screen.SetResolution(r.width, r.height, settings.fullscreen ? FullScreenMode.FullScreenWindow : FullScreen
      Mode.Windowed);
    }

    private void OnQualityChanged(int index)
    {
        settings.qualityIndex = index;
        QualitySettings.SetQualityLevel(index);
    }

    private void OnFpsChanged(int index)
    {
        settings.targetFrameRate = fpsOptions[index];
        Application.targetFrameRate = fpsOptions[index];
    }

    private void OnFullscreenChanged(bool isFullscreen)
    {
        settings.fullscreen = isFullscreen;
        Screen.fullScreen = isFullscreen;
    }

    private void OnVsyncChanged(bool isVsync)
    {
        settings.vsync = isVsync;
        QualitySettings.vSyncCount = isVsync ? 1 : 0;
        Application.targetFrameRate = isVsync ? -1 : settings.targetFrameRate;

        // Gray out FPS dropdown ? irrelevant when vsync is controlling framerate
        fpsDropdown.interactable = !isVsync;
    }

    // -------------------------------------------------------
    // Helpers
    // -------------------------------------------------------

    private void OnResetKillsClicked()
    {
        PlayerPrefs.SetInt("Skill_TotalKills", 0);
        PlayerPrefs.Save();
        if (PlayerSkill.Instance != null) PlayerSkill.Instance.ResetKills();
    }

    private void OnCameraShakeChanged(bool value)
    {
        settings.cameraShake = value;
        settings.Save();
    }

    private void OnScreenspaceReticleChanged(bool value)
    {
        settings.screenspaceReticle = value;
        settings.Save();

        AimReticle ar = FindFirstObjectByType<AimReticle>();
        if (ar != null) ar.SetScreenspaceMode(value);
    }

    private void OnHardcoreAimChanged(bool value)
    {
        settings.hardcoreAim = value;
        settings.Save();

    }

    private void OnCursorSpeedChanged(float value)
    {
        settings.controllerCursorSpeed = value;
        if (PlayerInput.Instance != null) PlayerInput.Instance.cursorSpeed = value;
        UpdateControllerLabel(cursorSpeedLabel, "Cursor Speed", value, 200f, 6000f);
    }

    private void OnDeadzoneChanged(float value)
    {
        settings.controllerDeadzone = value;
        if (PlayerInput.Instance != null) PlayerInput.Instance.deadzone = value;
        UpdateControllerLabel(deadzoneLabel, "Deadzone", value, 0.05f, 0.5f);
    }

    private void UpdateControllerLabel(TextMeshProUGUI label, string name, float value, float min, float max)
    {
        if (label == null) return;
        int pct = Mathf.RoundToInt((value - min) / (max - min) * 100f);
        label.text = $"{name}: {pct}%";
    }

    private void UpdateLabel(TextMeshProUGUI label, string name, float value)
    {
        if (label == null) return;
        label.text = $"{name}: {Mathf.RoundToInt(value * 100)}%";
    }
}`,
      },
      {
        id: "Scripts__PlayerInput",
        path: "Scripts\\PlayerInput.cs",
        name: "PlayerInput.cs",
        description: `Central input abstraction unifying keyboard+mouse and controller. Maintains a virtual cursor with configurable acceleration/deceleration. Provides aim assist with adjustable pull strength and escape threshold. AimPosition replaces Input.mousePosition throughout the codebase.`,
        code: `using UnityEngine;
using UnityEngine.SceneManagement;
using UnityEngine.UI;

/// <summary>
/// Central input abstraction. Handles keyboard+mouse AND controller transparently.
///
/// Required Unity Input Manager axes (Edit > Project Settings > Input Manager):
///   Name           | Type       | Axis  | Joy Num
///   ?????????????????????????????????????????????
///   RightStickX    | Joystick   |  4th  | All
///   RightStickY    | Joystick   |  5th  | All
///   LeftTrigger    | Joystick   |  9th  | All   (invert: off)
///   RightTrigger   | Joystick   | 10th  | All   (invert: off)
///
/// Default Unity axes "Horizontal" / "Vertical" cover the left stick automatically.
/// Xbox button reference: 0=A, 1=B, 2=X, 3=Y, 4=LB, 5=RB
/// </summary>
public class PlayerInput : MonoBehaviour
{
    public static PlayerInput Instance { get; private set; }

    /// <summary>
    /// The player's saved settings. Solo reads them from the GameManager; co-op zones
    /// have no GameManager, so fall back to the copy this object holds.
    /// </summary>
    public static SystemSettings Settings
    {
        get
        {
            if (GameManager.Instance != null && GameManager.Instance.settings != null)
                return GameManager.Instance.settings;
            return Instance != null ? Instance.systemSettings : null;
        }
    }

    // ?? Inspector ???????????????????????????????????????????????????????????
    [Header("Controller Feel")]
    [Tooltip("How fast the virtual crosshair moves (pixels per second at full stick deflection)")]
    public float cursorSpeed = 800f;

    [Tooltip("Axis value below which triggers / sticks are ignored")]
    [Range(0f, 0.5f)]
    public float deadzone = 0.15f;

    [Tooltip("Exponent applied to stick input ? higher = more precision near centre, faster at edges (1 = linear)"
      )]
    [Range(1f, 3f)]
    public float aimCurve = 1.8f;

    [Tooltip("How quickly cursor velocity ramps up when stick is pushed (higher = snappier)")]
    [Range(1f, 50f)]
    public float aimAcceleration = 30f;

    [Tooltip("How quickly cursor decelerates when stick is partially released (higher = snappier)")]
    [Range(1f, 50f)]
    public float aimDeceleration = 16f;

    [Tooltip("Flip the vertical axis of the left stick / right stick aim")]
    public bool invertY = false;

    [Tooltip("Snap aim toward nearest enemy when stick is pointing near them")]
    public bool aimAssist = true;

    [Tooltip("How strongly the cursor is pulled toward the target (0 = off, 1 = instant snap)")]
    [Range(0f, 1f)]
    public float aimPull = 0.5f;

    [Tooltip("How easily the player can break out of the pull. -1 = must push almost directly opposite; 0 = any op
      posing input escapes; 1 = any non-toward input escapes")]
    [Range(-1f, 1f)]
    public float aimEscapeThreshold = 0f;

    [Tooltip("Right-stick scroll speed in the skill tree (pixels per second)")]
    [Range(100f, 1200f)]
    public float scrollSpeed = 600f;

    [Header("Virtual Crosshair (optional)")]
    [Tooltip("Assign a RectTransform crosshair image to show while using controller")]
    public RectTransform virtualCrosshair;

    [Header("Settings")]
    [Tooltip("Optional ? leave empty if not using the settings menu")]
    public SystemSettings systemSettings;

    // ?? Runtime state ???????????????????????????????????????????????????????
    private Vector2 _virtualCursorPos;
    private Vector2 _cursorVelocity;
    private bool _usingController;
    private bool _leftTriggerWasDown;

    // Aim assist
    private Collider[] _aimTargets = new Collider[0];
    private Transform[] _aimFallback = new Transform[0]; // UFO: no hitbox collider
    private float       _aimTargetRefresh;
    private Vector2     _aimAssistVel;

    // ?? Lifecycle ????????????????????????????????????????????????????????????
    void Awake()
    {
        if (Instance != null && Instance != this) { Destroy(gameObject); return; }
        Instance = this;
    }

    void Start()
    {
        // Load saved controller settings if available
        if (systemSettings != null)
        {
            systemSettings.Load();
            cursorSpeed     = systemSettings.controllerCursorSpeed;
            deadzone        = systemSettings.controllerDeadzone;
            aimCurve        = systemSettings.controllerAimCurve;
            aimAcceleration = systemSettings.controllerAimAccel;
            aimDeceleration = systemSettings.controllerAimDecel;
            invertY         = systemSettings.controllerInvertY;
            scrollSpeed     = systemSettings.controllerScrollSpeed;
            aimAssist       = systemSettings.controllerAimAssist;
            aimPull              = systemSettings.controllerAimPull;
            aimEscapeThreshold   = systemSettings.controllerAimEscape;
        }

        Debug.Log("[PlayerInput] Controllers seen at start: " + string.Join(", ", Input.GetJoystickNames()));

        // Start crosshair in screen centre
        _virtualCursorPos = new Vector2(Screen.width * 0.5f, Screen.height * 0.5f);
        RefreshCrosshair();
    }

    void Update()
    {
        DetectInputSource();

        bool ltDown = LeftTrigger > deadzone;
        LeftTriggerPressed = ltDown && !_leftTriggerWasDown;
        _leftTriggerWasDown = ltDown;

        if (_usingController)
        {
            UpdateVirtualCursor();
            if (aimAssist) ApplyAimAssist();
        }

        RefreshCrosshair();
        // Start is handled by PauseMenu
    }

    // ?????????????????????????????????????????????????????????????????????????
    //  Public API
    // ?????????????????????????????????????????????????????????????????????????

    /// <summary>Screen-space aim position. Drop-in replacement for Input.mousePosition.</summary>
    public Vector3 AimPosition => _usingController
        ? new Vector3(_virtualCursorPos.x, _virtualCursorPos.y, 0f)
        : Input.mousePosition;

    /// Whether any controller is currently driving input
    public bool IsUsingController => _usingController;

    // ?? Actions ??????????????????????????????????????????????????????????????

    /// Fire (held) ? LMB or Right Trigger (A button excluded on controller)
    public bool FireHeld => _usingController ? RightTrigger > deadzone : KeyBindings.Held(GameAction.Fire);

    /// ADS / Scope (held) ? RMB only (Left Trigger is now grenade)
    public bool AdsHeld => KeyBindings.Held(GameAction.Aim);

    public bool LeftTriggerPressed { get; private set; }

    /// Reload (pressed once) ? R key, RMB, or X button (button 2)
    public bool ReloadPressed =>
        KeyBindings.Down(GameAction.Reload) ||
        Input.GetKeyDown(KeyCode.JoystickButton2);

    /// Throw grenade (pressed once) ? G key or Y button (button 3) or Left Trigger
    public bool GrenadePressed =>
        KeyBindings.Down(GameAction.Grenade) ||
        Input.GetKeyDown(KeyCode.JoystickButton3) ||
        LeftTriggerPressed;

    /// Open/close Skill Store ? S key or Back button (button 6)
    public bool SkillStorePressed =>
        KeyBindings.Down(GameAction.SkillStore) ||
        Input.GetKeyDown(KeyCode.JoystickButton6);

    // ?? Weapon slots ?????????????????????????????????????????????????????????
    // Keyboard: number keys 1-5  |  Controller: RB cycles forward, LB cycles back
    public bool Weapon1 => KeyBindings.Down(GameAction.Weapon1);
    public bool Weapon2 => KeyBindings.Down(GameAction.Weapon2);
    public bool Weapon3 => KeyBindings.Down(GameAction.Weapon3);
    public bool Weapon4 => KeyBindings.Down(GameAction.Weapon4);
    public bool Weapon5 => KeyBindings.Down(GameAction.Weapon5);

    /// RB ? cycle weapon forward
    public bool WeaponNext => Input.GetKeyDown(KeyCode.JoystickButton5);

    /// LB ? cycle weapon back
    public bool WeaponPrev => Input.GetKeyDown(KeyCode.JoystickButton4);

    // ?? Look delta (for scoped sniper) ???????????????????????????????????????
    /// Horizontal look delta (Mouse X or right-stick X, sensitivity already applied)
    public float LookX => _usingController
        ? ApplyDeadzone(Input.GetAxis("RightStickX"))
        : Input.GetAxis("Mouse X");

    /// Vertical look delta (Mouse Y or right-stick Y, sensitivity already applied)
    public float LookY => _usingController
        ? ApplyDeadzone(Input.GetAxis("RightStickY"))
        : Input.GetAxis("Mouse Y");

    // ?? Raw trigger values ???????????????????????????????????????????????????
    public float RightTrigger => Mathf.Max(0f, Input.GetAxisRaw("RightTrigger"));
    public float LeftTrigger  => Mathf.Max(0f, Input.GetAxisRaw("LeftTrigger"));

    // ?? Spray hold (mirrors Fire1 logic for RaycastWeapon) ???????????????????
    public bool FireSprayHeld => _usingController ? RightTrigger > deadzone : KeyBindings.Held(GameAction.Fire);

    /// Hold breath (steady aim) ? Left/Right Shift
    public bool HoldBreath =>
        KeyBindings.Held(GameAction.HoldBreath);

    // ?????????????????????????????????????????????????????????????????????????
    //  Private helpers
    // ?????????????????????????????????????????????????????????????????????????

    void DetectInputSource()
    {
        // Controller input detected?
        bool controllerMoved =
            Mathf.Abs(Input.GetAxisRaw("RightStickX")) > deadzone ||
            Mathf.Abs(Input.GetAxisRaw("RightStickY")) > deadzone ||
            RightTrigger > deadzone ||
            LeftTrigger  > deadzone;

        // Any joystick button
        if (!controllerMoved)
        {
            for (int i = 0; i <= 5; i++)
                if (Input.GetKeyDown((KeyCode)(KeyCode.JoystickButton0 + i)))
                    controllerMoved = true;
        }

        // Mouse/keyboard input detected?
        bool mouseMoved =
            Mathf.Abs(Input.GetAxisRaw("Mouse X")) > 0.01f ||
            Mathf.Abs(Input.GetAxisRaw("Mouse Y")) > 0.01f;

        // The controller wins when both move in the same frame. Before, any mouse movement
        // at all (a mouse that drifts or sits on an uneven surface) switched the controller
        // straight back off, which killed stick aiming and trigger fire.
        bool was = _usingController;
        if (controllerMoved)   _usingController = true;
        else if (mouseMoved)   _usingController = false;

        if (was != _usingController)
            Debug.Log("[PlayerInput] Now using " + (_usingController ? "controller" : "mouse and keyboard") +
                      ". Controllers seen: " + string.Join(", ", Input.GetJoystickNames()));
    }

    void UpdateVirtualCursor()
    {
        // Combine both sticks ? player can use either or both
        float rx = ApplyDeadzone(Mathf.Clamp(Input.GetAxis("RightStickX") + Input.GetAxis("Horizontal"),  -1f, 1f)
      );
        // Vertical axis has invert:1 in InputManager; negate RightStickY to match
        float ry = ApplyDeadzone(Mathf.Clamp(-Input.GetAxis("RightStickY") + Input.GetAxis("Vertical"), -1f, 1f));

        // Apply acceleration curve: preserves direction, bends magnitude
        float yDir = invertY ? -1f : 1f;
        Vector2 target = new Vector2(
             Mathf.Sign(rx) * Mathf.Pow(Mathf.Abs(rx), aimCurve) * cursorSpeed,
            yDir * Mathf.Sign(ry) * Mathf.Pow(Mathf.Abs(ry), aimCurve) * cursorSpeed
        );

        // Snap to zero on full release; use separate accel/decel rates otherwise
        if (target == Vector2.zero)
            _cursorVelocity = Vector2.zero;
        else
        {
            bool accelerating = target.sqrMagnitude >= _cursorVelocity.sqrMagnitude;
            float rate = accelerating ? aimAcceleration : aimDeceleration;
            _cursorVelocity = Vector2.Lerp(_cursorVelocity, target, rate * Time.deltaTime);
        }

        _virtualCursorPos += _cursorVelocity * Time.deltaTime;
        _virtualCursorPos.x = Mathf.Clamp(_virtualCursorPos.x, 0f, Screen.width);
        _virtualCursorPos.y = Mathf.Clamp(_virtualCursorPos.y, 0f, Screen.height);
    }

    void RefreshCrosshair()
    {
        if (virtualCrosshair == null) return;
        virtualCrosshair.gameObject.SetActive(_usingController);

        if (_usingController)
        {
            // Convert screen position to canvas local position
            Canvas canvas = virtualCrosshair.GetComponentInParent<Canvas>();
            if (canvas == null) return;
            RectTransformUtility.ScreenPointToLocalPointInRectangle(
                canvas.transform as RectTransform,
                _virtualCursorPos,
                canvas.renderMode == RenderMode.ScreenSpaceOverlay ? null : canvas.worldCamera,
                out Vector2 localPoint
            );
            virtualCrosshair.anchoredPosition = localPoint;
        }
    }
    public void GoToMainMenu()
    {
        Debug.Log("Loading Main Menu...");
        SceneManager.LoadScene(0);
    }

    float ApplyDeadzone(float value) =>
        Mathf.Abs(value) < deadzone ? 0f : value;

    // ?? Aim assist ???????????????????????????????????????????????????????????

    void ApplyAimAssist()
    {
        // Refresh target list once per second to avoid per-frame FindObjectsByType
        _aimTargetRefresh -= Time.deltaTime;
        if (_aimTargetRefresh <= 0f)
        {
            _aimTargetRefresh = 1f;
            RefreshAimTargets();
        }

        if (_aimTargets.Length == 0 && _aimFallback.Length == 0) return;

        Camera cam = Camera.main;
        if (cam == null) return;

        const float MagnetRadius = 250f;  // screen pixels

        Vector2 bestScreen = Vector2.zero;
        float   bestDist   = float.MaxValue;

        foreach (var col in _aimTargets)
        {
            if (col == null) continue;
            if (col.bounds.center.y < 0.5f) continue; // still underground
            Vector3 sp = cam.WorldToScreenPoint(col.bounds.center);
            if (sp.z <= 0f) continue;
            float d = Vector2.Distance(_virtualCursorPos, new Vector2(sp.x, sp.y));
            if (d < bestDist) { bestDist = d; bestScreen = new Vector2(sp.x, sp.y); }
        }
        foreach (var t in _aimFallback)
        {
            if (t == null) continue;
            Vector3 sp = cam.WorldToScreenPoint(t.position);
            if (sp.z <= 0f) continue;
            float d = Vector2.Distance(_virtualCursorPos, new Vector2(sp.x, sp.y));
            if (d < bestDist) { bestDist = d; bestScreen = new Vector2(sp.x, sp.y); }
        }

        if (bestDist >= MagnetRadius)
        {
            _aimAssistVel = Vector2.zero;
            return;
        }

        // Release pull if player is actively steering away from the target
        Vector2 stickDir = new Vector2(
            Input.GetAxis("RightStickX") + Input.GetAxis("Horizontal"),
            -Input.GetAxis("RightStickY") + Input.GetAxis("Vertical")
        ).normalized;
        Vector2 toTarget = (bestScreen - _virtualCursorPos).normalized;
        if (Vector2.Dot(stickDir, toTarget) < aimEscapeThreshold)
        {
            _aimAssistVel = Vector2.zero;
            return;
        }

        if (aimPull < 0.01f) { _aimAssistVel = Vector2.zero; return; }

        // Quadratic curve: low pull = gentle, high pull = aggressive snap
        float curved = aimPull * aimPull;
        float smoothTime = Mathf.Lerp(0.18f, 0.001f, curved);
        _virtualCursorPos = Vector2.SmoothDamp(
            _virtualCursorPos, bestScreen, ref _aimAssistVel, smoothTime, float.MaxValue, Time.deltaTime);
    }

    void RefreshAimTargets()
    {
        var hitboxes = Object.FindObjectsByType<Hitbox>(FindObjectsSortMode.None);
        var ufo      = Object.FindFirstObjectByType<UFOHealth>();

        var cols = new System.Collections.Generic.List<Collider>();
        var fallback = new System.Collections.Generic.List<Transform>();

        foreach (var hb in hitboxes)
        {
            if (hb.hitType != HitType.Head) continue;
            var zh = hb.GetComponentInParent<ZombieHealth>();
            if (zh == null || zh.isDead) continue;
            var walker = zh.GetComponent<ZombieWalker>();
            if (walker != null && !walker.enabled) continue; // rising, not yet walking
            var col = hb.GetComponent<Collider>();
            if (col != null) cols.Add(col);
            else fallback.Add(hb.transform);
        }
        if (ufo != null && !ufo.IsDead) fallback.Add(ufo.transform);

        _aimTargets  = cols.ToArray();
        _aimFallback = fallback.ToArray();
    }
}`,
      },
      {
        id: "Scripts__KeyBindings",
        path: "Scripts\\KeyBindings.cs",
        name: "KeyBindings.cs",
        description: `Full rebindable key-binding system. Stores two slots per GameAction enum value. Set/Clear/ResetAll persist to PlayerPrefs. Bindable() returns a filtered list that excludes reserved keys (Escape, Backspace, Enter, console toggle, controller face buttons).`,
        code: `using System.Collections.Generic;
using UnityEngine;

/// <summary>The actions a player can rebind in Settings ? Controls.</summary>
public enum GameAction
{
    Fire, Aim, Reload, Grenade, SkillStore, Pause, HoldBreath,
    Weapon1, Weapon2, Weapon3, Weapon4, Weapon5
}

/// <summary>
/// Keyboard keys and mouse buttons for each action, two per action, saved in PlayerPrefs.
/// The game reads input through here (KeyBindings.Down / Held) instead of fixed keys.
/// Controller buttons are not part of this.
/// </summary>
public static class KeyBindings
{
    public const int Slots = 2;

    // {first, second} per action, in GameAction order. These match the controls the game had before rebinding.
    static readonly KeyCode[,] Defaults =
    {
        { KeyCode.Mouse0,  KeyCode.None },        // Fire
        { KeyCode.Mouse1,  KeyCode.None },        // Aim
        { KeyCode.R,       KeyCode.Mouse1 },      // Reload
        { KeyCode.G,       KeyCode.Mouse2 },      // Throw Grenade
        { KeyCode.S,       KeyCode.None },        // Skill Store
        { KeyCode.P,       KeyCode.None },        // Pause
        { KeyCode.LeftShift, KeyCode.RightShift },// Hold Breath
        { KeyCode.Alpha1,  KeyCode.None },
        { KeyCode.Alpha2,  KeyCode.None },
        { KeyCode.Alpha3,  KeyCode.None },
        { KeyCode.Alpha4,  KeyCode.None },
        { KeyCode.Alpha5,  KeyCode.None },
    };

    public static readonly string[] Names =
    {
        "Fire", "Aim", "Reload", "Throw Grenade", "Skill Store", "Pause", "Hold Breath (Sniper)",
        "Weapon 1", "Weapon 2", "Weapon 3", "Weapon 4", "Weapon 5"
    };

    static KeyCode[,] _keys;
    static List<KeyCode> _bindable;

    // The first slot keeps the name used before there were two, so earlier saves still load
    static string PrefKey(int action, int slot) => (slot == 0 ? "Key_" : "Key2_") + (GameAction)action;

    static void EnsureLoaded()
    {
        if (_keys != null) return;
        int n = Defaults.GetLength(0);
        _keys = new KeyCode[n, Slots];
        for (int a = 0; a < n; a++)
            for (int s = 0; s < Slots; s++)
                _keys[a, s] = (KeyCode)PlayerPrefs.GetInt(PrefKey(a, s), (int)Defaults[a, s]);
    }

    public static KeyCode Get(GameAction action, int slot = 0)
    {
        EnsureLoaded();
        return _keys[(int)action, slot];
    }

    public static bool Down(GameAction action)
    {
        EnsureLoaded();
        for (int s = 0; s < Slots; s++)
        {
            KeyCode k = _keys[(int)action, s];
            if (k != KeyCode.None && Input.GetKeyDown(k)) return true;
        }
        return false;
    }

    public static bool Held(GameAction action)
    {
        EnsureLoaded();
        for (int s = 0; s < Slots; s++)
        {
            KeyCode k = _keys[(int)action, s];
            if (k != KeyCode.None && Input.GetKey(k)) return true;
        }
        return false;
    }

    /// <summary>Binds a key or mouse button. If another action already uses it, that one takes this slot's old ke
      y.</summary>
    public static void Set(GameAction action, int slot, KeyCode key)
    {
        EnsureLoaded();
        int idx = (int)action;
        KeyCode old = _keys[idx, slot];
        if (old == key) return;

        for (int a = 0; a < _keys.GetLength(0); a++)
        {
            for (int s = 0; s < Slots; s++)
            {
                if ((a == idx && s == slot) || _keys[a, s] != key) continue;
                _keys[a, s] = old;
                PlayerPrefs.SetInt(PrefKey(a, s), (int)old);
            }
        }
        _keys[idx, slot] = key;
        PlayerPrefs.SetInt(PrefKey(idx, slot), (int)key);
        PlayerPrefs.Save();
    }

    /// <summary>Leaves a slot empty.</summary>
    public static void Clear(GameAction action, int slot)
    {
        EnsureLoaded();
        _keys[(int)action, slot] = KeyCode.None;
        PlayerPrefs.SetInt(PrefKey((int)action, slot), (int)KeyCode.None);
        PlayerPrefs.Save();
    }

    public static void ResetAll()
    {
        EnsureLoaded();
        for (int a = 0; a < _keys.GetLength(0); a++)
            for (int s = 0; s < Slots; s++)
            {
                _keys[a, s] = Defaults[a, s];
                PlayerPrefs.DeleteKey(PrefKey(a, s));
            }
        PlayerPrefs.Save();
    }

    /// <summary>Inputs a player may pick: keys and mouse buttons. Escape cancels, Backspace clears,
    /// and the console, Enter and controller buttons are left out.</summary>
    public static List<KeyCode> Bindable()
    {
        if (_bindable != null) return _bindable;
        _bindable = new List<KeyCode>();
        foreach (KeyCode k in System.Enum.GetValues(typeof(KeyCode)))
        {
            if (k == KeyCode.None || k == KeyCode.Escape || k == KeyCode.Backspace || k == KeyCode.BackQuote) cont
      inue;
            if (k == KeyCode.Return || k == KeyCode.KeypadEnter) continue;
            if ((int)k >= (int)KeyCode.JoystickButton0) continue; // controller buttons
            if (!_bindable.Contains(k)) _bindable.Add(k);
        }
        return _bindable;
    }

    /// <summary>Readable name: "Alpha1" becomes "1", "LeftShift" becomes "Left Shift", Mouse1 becomes "Right Mous
      e".</summary>
    public static string Label(KeyCode key)
    {
        switch (key)
        {
            case KeyCode.None:   return "?";
            case KeyCode.Mouse0: return "Left Mouse";
            case KeyCode.Mouse1: return "Right Mouse";
            case KeyCode.Mouse2: return "Middle Mouse";
            case KeyCode.Mouse3: return "Mouse 4";
            case KeyCode.Mouse4: return "Mouse 5";
            case KeyCode.Mouse5: return "Mouse 6";
            case KeyCode.Mouse6: return "Mouse 7";
        }
        string s = key.ToString();
        if (s.StartsWith("Alpha")) return s.Substring(5);
        if (s.StartsWith("Keypad")) s = "Num" + s.Substring(6);
        return System.Text.RegularExpressions.Regex.Replace(s, "(?<=[a-z0-9])(?=[A-Z])", " ");
    }
}`,
      },
      {
        id: "Scripts__MouseLook",
        path: "Scripts\\MouseLook.cs",
        name: "MouseLook.cs",
        description: `Classic first-person mouse-look component. Accumulates yaw on the player body and pitch on the camera, clamping vertical look. Integrates with PlayerInput for unified input.`,
        code: `using UnityEngine;

public class MouseLook : MonoBehaviour
{
    public float mouseSensitivity = 100f;
    public Transform playerBody;

    float xRotation = 0f;

    void Start()
    {
        Cursor.lockState = CursorLockMode.Locked;
    }

    void Update()
    {
        float mouseX = Input.GetAxis("Mouse X") * mouseSensitivity * Time.deltaTime;
        float mouseY = Input.GetAxis("Mouse Y") * mouseSensitivity * Time.deltaTime;

        xRotation -= mouseY;
        xRotation = Mathf.Clamp(xRotation, -90f, 90f);

        transform.localRotation = Quaternion.Euler(xRotation, 0f, 0f);
        if (playerBody != null) playerBody.Rotate(Vector3.up * mouseX);
    }
}`,
      },
      {
        id: "Scripts__AimCalibration",
        path: "Scripts\\AimCalibration.cs",
        name: "AimCalibration.cs",
        description: `Static helper class that stores a ±10% screen-offset calibration for the aim cursor, persisted in PlayerPrefs. Both RaycastWeapon and the pause-menu aim-calibration sliders read and write through this class.`,
        code: `using UnityEngine;

/// <summary>
/// The player's own aim adjustment, set in the pause menu options and saved on this machine.
/// It is added to each weapon's aim offset, as a fraction of the screen (0.01 = 1% of the
/// width or height), so it can correct for a different monitor or TV.
/// </summary>
public static class AimCalibration
{
    public const float Limit = 0.1f;   // sliders run from -Limit to +Limit

    static bool _loaded;
    static float _x, _y;

    static void EnsureLoaded()
    {
        if (_loaded) return;
        _loaded = true;
        _x = PlayerPrefs.GetFloat("AimCal_X", 0f);
        _y = PlayerPrefs.GetFloat("AimCal_Y", 0f);
    }

    public static float X { get { EnsureLoaded(); return _x; } }
    public static float Y { get { EnsureLoaded(); return _y; } }

    public static void Set(float x, float y)
    {
        EnsureLoaded();
        _x = Mathf.Clamp(x, -Limit, Limit);
        _y = Mathf.Clamp(y, -Limit, Limit);
        PlayerPrefs.SetFloat("AimCal_X", _x);
        PlayerPrefs.SetFloat("AimCal_Y", _y);
        PlayerPrefs.Save();
    }
}`,
      },
      {
        id: "Scripts__AimDebug",
        path: "Scripts\\AimDebug.cs",
        name: "AimDebug.cs",
        description: `Debug overlay that visualises the aim pipeline: draws the virtual cursor position, aim-assist pull vector, and weapon sway/spread cone on screen. Only active when the DEBUG symbol is defined.`,
        code: `using UnityEngine;

/// <summary>
/// Temporary aim check. Press F8 in the editor or a development build to toggle.
/// Draws a red cross where Unity thinks the mouse is, a yellow cross where the shot ray
/// lands on screen, and a line of numbers. If the red cross is not under the real cursor,
/// the mouse position Unity reports is wrong (screen size / DPI / window mode problem).
/// Delete this file when the aim is sorted.
/// </summary>
public class AimDebug : MonoBehaviour
{
#if UNITY_EDITOR || DEVELOPMENT_BUILD
    bool _on;
    GUIStyle _style;

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
    static void Boot()
    {
        if (FindFirstObjectByType<AimDebug>() != null) return;
        var go = new GameObject("AimDebug");
        DontDestroyOnLoad(go);
        go.AddComponent<AimDebug>();
    }

    void Update()
    {
        if (Input.GetKeyDown(KeyCode.F8)) _on = !_on;
    }

    void OnGUI()
    {
        if (!_on) return;
        if (_style == null)
        {
            _style = new GUIStyle(GUI.skin.label) { fontSize = 16, fontStyle = FontStyle.Bold };
            _style.normal.textColor = Color.white;
        }

        Vector3 mouse = Input.mousePosition;
        Camera cam = Camera.main;

        // GUI y runs top-down, mouse y bottom-up
        DrawCross(new Vector2(mouse.x, Screen.height - mouse.y), Color.red);

        string info = "Screen " + Screen.width + "x" + Screen.height + "  mode " + Screen.fullScreenMode
            + "  dpi " + Screen.dpi.ToString("F0")
            + "\\nmouse " + mouse.x.ToString("F0") + ", " + mouse.y.ToString("F0");

        if (cam != null)
        {
            Rect r = cam.pixelRect;
            info += "\\ncam pixelRect " + r.x.ToString("F0") + "," + r.y.ToString("F0") + " " + r.width.ToString("F
      0") + "x" + r.height.ToString("F0")
                + "  fov " + cam.fieldOfView.ToString("F1") + "  aspect " + cam.aspect.ToString("F3");

            Ray ray = cam.ScreenPointToRay(mouse);
            if (Physics.Raycast(ray, out RaycastHit hit, 500f))
            {
                Vector3 back = cam.WorldToScreenPoint(hit.point);
                DrawCross(new Vector2(back.x, Screen.height - back.y), Color.yellow);
                info += "\\nhit " + hit.collider.name + "  dist " + hit.distance.ToString("F1");
            }
        }
        else info += "\\nno Camera.main";

        GUI.Label(new Rect(20, 20, 900, 120), info, _style);
    }

    static void DrawCross(Vector2 p, Color c)
    {
        Color old = GUI.color;
        GUI.color = c;
        GUI.DrawTexture(new Rect(p.x - 12, p.y - 1, 24, 2), Texture2D.whiteTexture);
        GUI.DrawTexture(new Rect(p.x - 1, p.y - 12, 2, 24), Texture2D.whiteTexture);
        GUI.color = old;
    }
#endif
}`,
      },
      {
        id: "Scripts__AspectLock",
        path: "Scripts\\AspectLock.cs",
        name: "AspectLock.cs",
        description: `Forces 16:9 on standalone builds by converting exclusive fullscreen to borderless windowed. Optionally adds letterbox bars via camera-rect manipulation when the monitor is not 16:9.`,
        code: `using System;
using UnityEngine;

/// <summary>
/// Keeps the game 16:9. Starts itself in every scene, nothing to add.
/// Windowed: the window is kept 16:9. Fullscreen is always borderless windowed (never
/// exclusive); it matches the desktop, and on a monitor that isn't 16:9 the game is drawn
/// in a centred 16:9 area with black bars (see LateUpdate).
/// </summary>
public class AspectLock : MonoBehaviour
{
    const float Target = 16f / 9f;

    public static bool Is16x9(int width, int height) =>
        height > 0 && Mathf.Abs(width / (float)height - Target) < 0.02f;

    /// <summary>The monitor's resolutions that are 16:9 (all of them if it has none).</summary>
    public static Resolution[] Resolutions()
    {
        var wide = Array.FindAll(Screen.resolutions, r => Is16x9(r.width, r.height));
        return wide.Length > 0 ? wide : Screen.resolutions;
    }

    int _w, _h;
    FullScreenMode _mode;

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.AfterSceneLoad)]
    static void Boot()
    {
        if (FindFirstObjectByType<AspectLock>() != null) return;
        var go = new GameObject("AspectLock");
        DontDestroyOnLoad(go);
        go.AddComponent<AspectLock>();
    }

    // ?? Letterbox ????????????????????????????????????????????????????????
    // On a screen that isn't 16:9 (borderless fullscreen on an ultrawide, say) the game
    // is drawn in a centred 16:9 area with black bars, so what the player sees and where
    // shots land is always the shape the game was tuned for.
    // Black bars are switched off while the aim is being checked; set true to bring them back
    const bool Letterbox = false;

    Camera _barsCam;
    readonly System.Collections.Generic.HashSet<Camera> _boxed = new();
    Camera[] _cams = new Camera[16];

    static Rect GameRect()
    {
        float screenAspect = Screen.width / (float)Mathf.Max(1, Screen.height);
        if (Mathf.Abs(screenAspect - Target) < 0.01f) return new Rect(0f, 0f, 1f, 1f);
        if (screenAspect > Target)
        {
            float w = Target / screenAspect;               // narrower than the screen: bars left and right
            return new Rect((1f - w) * 0.5f, 0f, w, 1f);
        }
        float h = screenAspect / Target;                   // shorter than the screen: bars top and bottom
        return new Rect(0f, (1f - h) * 0.5f, 1f, h);
    }

    void EnsureBarsCamera()
    {
        if (_barsCam != null) return;
        var go = new GameObject("AspectLockBars");
        go.transform.SetParent(transform, false);
        _barsCam = go.AddComponent<Camera>();
        _barsCam.clearFlags = CameraClearFlags.SolidColor;
        _barsCam.backgroundColor = Color.black;
        _barsCam.cullingMask = 0;
        _barsCam.depth = -1000f;
        _barsCam.rect = new Rect(0f, 0f, 1f, 1f);
        _barsCam.useOcclusionCulling = false;
    }

    void LateUpdate()
    {
        Rect box = GameRect();
        bool boxing = Letterbox && (box.width < 0.999f || box.height < 0.999f);

        if (boxing) EnsureBarsCamera();
        if (_barsCam != null) _barsCam.enabled = boxing;

        if (_cams.Length < Camera.allCamerasCount) _cams = new Camera[Camera.allCamerasCount];
        int n = Camera.GetAllCameras(_cams);
        for (int i = 0; i < n; i++)
        {
            Camera c = _cams[i];
            if (c == null || c == _barsCam || c.targetTexture != null) continue;

            bool full = c.rect == new Rect(0f, 0f, 1f, 1f);
            if (boxing && full) { c.rect = box; _boxed.Add(c); }
            else if (!boxing && _boxed.Contains(c)) { c.rect = new Rect(0f, 0f, 1f, 1f); _boxed.Remove(c); }
            else if (boxing && _boxed.Contains(c) && c.rect != box) c.rect = box;   // screen shape changed
        }
        _boxed.RemoveWhere(c => c == null);
    }

    void Update()
    {
#if UNITY_STANDALONE
        // Only reacts when the size or mode changes, so a failed change can't loop
        if (Screen.width == _w && Screen.height == _h && Screen.fullScreenMode == _mode) return;
        _w = Screen.width; _h = Screen.height; _mode = Screen.fullScreenMode;

        // Fullscreen is always the borderless windowed kind, never exclusive
        if (_mode == FullScreenMode.ExclusiveFullScreen)
        {
            Screen.fullScreenMode = FullScreenMode.FullScreenWindow;
            return;
        }

        // Borderless fullscreen always matches the desktop, so only a window can be held to 16:9
        if (Screen.fullScreen || Is16x9(_w, _h)) return;
        Screen.SetResolution(Mathf.RoundToInt(_h * Target), _h, FullScreenMode.Windowed);
#endif
    }
}`,
      },
      {
        id: "Scripts__InGameConsole",
        path: "Scripts\\InGameConsole.cs",
        name: "InGameConsole.cs",
        description: `In-game debug console (toggled by a hotkey). Captures Unity Debug.Log output, displays it in a scrollable UI panel, and supports command entry — useful for cheat codes and dev testing without recompiling.`,
        code: `using System.Collections.Generic;
using UnityEngine;

/// <summary>
/// In-game log console. Press \` (the key under Esc) to show or hide it.
/// Creates itself when the game starts and survives scene changes, so nothing needs
/// adding to any scene. It records every log, warning and error from launch onward,
/// including ones written before it is first opened.
/// </summary>
public class InGameConsole : MonoBehaviour
{
    struct Entry
    {
        public string message;
        public string stack;
        public LogType type;
        public int count;
    }

    const int MaxEntries = 300;

    static readonly List<Entry> _entries = new();
    static InGameConsole _instance;

    bool _visible;
    bool _errorsOnly;
    Vector2 _scroll;
    bool _stickToBottom = true;
    GUIStyle _lineStyle;
    GUIStyle _stackStyle;

    [RuntimeInitializeOnLoadMethod(RuntimeInitializeLoadType.BeforeSceneLoad)]
    static void Boot()
    {
        if (_instance != null) return;
        var go = new GameObject("InGameConsole");
        DontDestroyOnLoad(go);
        _instance = go.AddComponent<InGameConsole>();
    }

    void OnEnable()  => Application.logMessageReceived += OnLog;
    void OnDisable() => Application.logMessageReceived -= OnLog;

    void OnLog(string message, string stack, LogType type)
    {
        // The same message repeating every frame is shown once with a counter
        if (_entries.Count > 0)
        {
            Entry last = _entries[_entries.Count - 1];
            if (last.message == message && last.type == type)
            {
                last.count++;
                _entries[_entries.Count - 1] = last;
                return;
            }
        }

        _entries.Add(new Entry { message = message, stack = stack, type = type, count = 1 });
        if (_entries.Count > MaxEntries) _entries.RemoveAt(0);
        if (_stickToBottom) _scroll.y = float.MaxValue;
    }

    void Update()
    {
        if (Input.GetKeyDown(KeyCode.BackQuote))
        {
            _visible = !_visible;
            if (_visible) _scroll.y = float.MaxValue;
        }
    }

    static bool IsProblem(LogType t) => t == LogType.Error || t == LogType.Exception || t == LogType.Assert;

    void OnGUI()
    {
        if (!_visible) return;

        if (_lineStyle == null)
        {
            _lineStyle = new GUIStyle(GUI.skin.label) { wordWrap = true, richText = false };
            _stackStyle = new GUIStyle(GUI.skin.label) { wordWrap = true, richText = false };
        }

        // Keep the text a readable size on any resolution
        float scale = Mathf.Max(1f, Screen.height / 900f);
        GUI.matrix = Matrix4x4.Scale(new Vector3(scale, scale, 1f));
        float width = Screen.width / scale;
        float height = Screen.height / scale * 0.6f;

        GUI.depth = -1000;
        GUI.color = new Color(0f, 0f, 0f, 0.88f);
        GUI.DrawTexture(new Rect(0f, 0f, width, height), Texture2D.whiteTexture);
        GUI.color = Color.white;

        GUILayout.BeginArea(new Rect(8f, 6f, width - 16f, height - 12f));

        GUILayout.BeginHorizontal();
        GUILayout.Label("CONSOLE   ( \` to close )", GUILayout.Width(220f));
        _errorsOnly = GUILayout.Toggle(_errorsOnly, " Errors only", GUILayout.Width(120f));
        _stickToBottom = GUILayout.Toggle(_stickToBottom, " Follow newest", GUILayout.Width(130f));
        GUILayout.FlexibleSpace();
        if (GUILayout.Button("Copy all", GUILayout.Width(90f))) GUIUtility.systemCopyBuffer = AllText(false);
        if (GUILayout.Button("Copy errors", GUILayout.Width(100f))) GUIUtility.systemCopyBuffer = AllText(true);
        if (GUILayout.Button("Clear", GUILayout.Width(70f))) _entries.Clear();
        GUILayout.EndHorizontal();

        _scroll = GUILayout.BeginScrollView(_scroll);
        for (int i = 0; i < _entries.Count; i++)
        {
            Entry e = _entries[i];
            bool problem = IsProblem(e.type);
            if (_errorsOnly && !problem) continue;

            _lineStyle.normal.textColor = problem ? new Color(1f, 0.4f, 0.4f)
                : e.type == LogType.Warning ? new Color(1f, 0.85f, 0.35f)
                : Color.white;
            GUILayout.Label(e.count > 1 ? "(x" + e.count + ") " + e.message : e.message, _lineStyle);

            // Where an error came from: the script and line
            if (problem && !string.IsNullOrEmpty(e.stack))
            {
                _stackStyle.normal.textColor = new Color(0.75f, 0.75f, 0.75f);
                GUILayout.Label(e.stack.TrimEnd(), _stackStyle);
            }
        }
        GUILayout.EndScrollView();

        GUILayout.EndArea();
        GUI.matrix = Matrix4x4.identity;
    }

    static string AllText(bool errorsOnly)
    {
        var sb = new System.Text.StringBuilder();
        foreach (Entry e in _entries)
        {
            bool problem = IsProblem(e.type);
            if (errorsOnly && !problem) continue;
            sb.Append('[').Append(e.type).Append("] ");
            if (e.count > 1) sb.Append("(x").Append(e.count).Append(") ");
            sb.AppendLine(e.message);
            if (problem && !string.IsNullOrEmpty(e.stack)) sb.AppendLine(e.stack.TrimEnd());
        }
        return sb.ToString();
    }
}`,
      },
    ],
  },
];