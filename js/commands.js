/**
 * Custom Terminal Commands
 * -----------------------------
 * In this file, define custom commands for your terminal application.
 * This will overwrite any built-in system commands if they exist.
 */
var customCommands = {};
var devicestatus = 'system';

/**
 * Base64 encodes a string.
*/
builtInCommands.base64enc = {
    about: "base64enc [string]<br>&nbsp;&nbsp;Base64 encode a string.",
    exe: function (args) {
        if (args.length == 1) {
            return "No string specified.";
        }
        args.shift();
        return btoa(args.join(" "));
    }
}

/**
 * Base64 decodes a string.
*/
builtInCommands.base64dec = {
    about: "base64dec [string]<br>&nbsp;&nbsp;Base64 decode a string.",
    exe: function (args) {
        if (args.length == 1) {
            return "No string specified.";
        }
        args.shift();
        return atob(args.join(" "));
    }
}

/**
 * Print a simple message.
 **/
customCommands.cow = {
    about: "cow<br>&nbsp;&nbsp;What does a cow say?",     // Help text for this command.
    exe: function () {                                     // Executed for this command.
        return "Moooooo!";
    }
};

/**
 * Prints a greeting to the user or to the given name.
 **/
customCommands.hello = {
    about: "hello [name ...]<br>&nbsp;&nbsp;Greet the user with a message.",
    exe: function (args) {                          // Executed for this command. args[0] contains the command name.
        if (args.length < 2) {
            return "Hello. Why don't you tell me your name?";
        }
        var name = "";
        for (var i = 1; i < args.length; i++) {
            name += args[i] + " ";
        }
        return "Hello " + name.trim();
    }
};

/**
 * Print certain system information.
 **/
customCommands.uname = {
    about: "Usage: uname [OPTION]...<br>Please enter '--help' to get it.",
    exe: function (args) {
        var information = "";
        if (args[1] && args[1] == "-a") {
            information += "Linux arch 6.1.9-arch1-2 #1 SMP PREEMPT_DYNAMIC Fri, 03 Feb 2023 18:49:53 +0000<br>x86_64 GNU/Linux";
        } else if (args[1] && args[1] == "-s") {
            information += "Linux";
        } else if (args[1] && args[1] == "-n") {
            information += "arch";
        } else if (args[1] && args[1] == "-r") {
            information += "6.1.9-arch1-2";
        } else if (args[1] && args[1] == "-v") {
            information += "#1 SMP PREEMPT_DYNAMIC Fri, 03 Feb 2023 18:49:53 +0000";
        } else if (args[1] && args[1] == "-m") {
            information += "x86_64";
        } else if (args[1] && args[1] == "-p") {
            information += "unknown";
        } else if (args[1] && args[1] == "-i") {
            information += "unknown";
        } else if (args[1] && args[1] == "-o") {
            information += "GNU/Linux";
        } else if (args[1] && args[1] == "--help") {
            information += "Usage: uname [OPTION]...";
            information += "<br>Print certain system information.  With no OPTION, same as -s.";
            information += "<br><br>&nbsp;&nbsp;-a (all)";
            information += "<br>&nbsp;&nbsp;-s (kernel-name)";
            information += "<br>&nbsp;&nbsp;-n (nodename)";
            information += "<br>&nbsp;&nbsp;-r (kernel-release)";
            information += "<br>&nbsp;&nbsp;-v (kernel-version)";
            information += "<br>&nbsp;&nbsp;-m (machine)";
            information += "<br>&nbsp;&nbsp;-p (processor)";
            information += "<br>&nbsp;&nbsp;-i (hardware-platform)";
            information += "<br>&nbsp;&nbsp;-o (operating-system)";
            information += "<br>&nbsp;&nbsp;&nbsp;&nbsp;--help";
            information += "<br>&nbsp;&nbsp;&nbsp;&nbsp;--version";
        } else if (args[1] && args[1] == "--version") {
            information += "uname (GNU coreutils) 9.1<br>Copyright (C) 2022 Free Software Foundation, Inc.";
            information += "<br>License GPLv3+: GNU GPL version 3 or later <https://gnu.org/licenses/gpl.html>.";
            information += "<br>This is free software: you are free to change and redistribute it.";
            information += "<br>There is NO WARRANTY, to the extent permitted by law.";
            information += "<br><br>Written by David MacKenzie.";
        } else if (!args[1]) {
            information += "Linux";
        } else {
            information += "uname: No such option.";
        }
        return information;
    }
}

function getQueryVariable(variable) {
    var query = window.location.search.substring(1);
    var vars = query.split("&");
    for (var i = 0; i < vars.length; i++) {
        var pair = vars[i].split("=");
        if (pair[0] == variable) { return pair[1]; }
    }
    return "aW52YWxpZCByZXF1ZXN0";
}

/**
 * Get Device Status
 **/
customCommands.status ={
    about: "Get device statu",
    exe: function () {
        return "Device status:&nbsp;&nbsp;" + devicestatus;
    }
}

/**
 * Fastboot
 **/
customCommands.fastboot = {
    about: "usage: fastboot [OPTION...] COMMAND...",
    exe: function (args) {
        var information = "";
        var result = "";
        if (args[1] && args[1] == "flash") {
            if (args[2] && args[2] == "boot") {
                if (args[3]) {
                    var result = term.catFile(args[3]);
                }
                if (devicestatus === 'bootloader' || devicestatus === 'fastbootd') {
                    if (args[3] && args[3] == "boot-official.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s<br>Nothing happened.";
                    } else if (args[3] && args[3] == "ksu-10581-Image-android12-5.10.81_2022-03-boot-gz.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!You have successfully completed this exam.";
                        information += "<br>The Group Password:&nbsp;&nbsp;" + atob(getQueryVariable("pwd"));
                    } else if (args[3] && args[3] == "ksu-10581-Image-android12-5.10.81_2022-03-boot-lz4.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!Your device has become a brick!";
                        information += "<br>Please continue to finish exam.";
                    } else if (args[3] && args[3] == "ksu-10581-Image-android12-5.10.81_2022-03-boot.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!Your device has become a brick!";
                        information += "<br>Please continue to finish exam.";
                    } else if (args[3] && args[3] == "ksu-10581-Image-android13-5.10.107_2022-05-boot.img" && result != false) {
                        information += "Sending 'boot_a' (196608 KB)&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  4.848s]";
                        information += "<br>Writing 'boot_a'&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.314s]";
                        information += "<br>Finished. Total time: 5.312s";
                        information += "<br>Congratulations!!Your device has become a brick!";
                        information += "<br>Please continue to finish exam.";
                    } else if (!args[3]) {
                        information += "fastboot: flash: Please choose a file which you need to flash.";
                    } else {
                        information += "fastboot: error: No such file or directory.";
                    }
                } else {
                    information += "fastboot: No connected devices found.";
                }
            } else if (!args[2]) {
                information += "fastboot: flash: Please choose the partition which you need to flash.<br>(Just need to flash boot.)";
            } else {
                information += "fastboot: flash: Needn't flash this partition.";
            }
        } else if (args[1] && args[1] == "devices") {
            if (devicestatus === 'bootloader') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;fastboot<br>&nbsp;";
            } else if (devicestatus === 'fastbootd') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;fastbootd<br>&nbsp;";
            } else {
                information += "&nbsp;";
            }
        } else if (args[1] && args[1] == "-h") {
            information += "usage: fastboot [OPTION...] COMMAND...<br><br>&nbsp;flash PARTITION [FILENAME]<br>&nbsp;devices<br>&nbsp;-h<br>&nbsp;reboot [bootloader/fastboot/recovery]";
        } else if (args[1] && args[1] == "reboot") {
            if (!args[2]) {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system'; 
                }
            } else if (args[2] && args[2] == "bootloader") {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader'; 
                }  
            } else if (args[2] && args[2] == "fastboot") {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd'; 
                }
            } else if (args[2] && args[2] == "recovery") {
                if (devicestatus === 'system') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'recovery') {
                    information += "fastboot: No connected devices found.";
                } else if (devicestatus === 'bootloader') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                } else if (devicestatus === 'fastbootd') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                }
            } else {
                information += "fastboot: usage: no command";
            }
        } else {
            information += "fastboot: usage: no command";
        }
        return information;
    }
}

/**
 * adb
 **/
customCommands.adb = {
    about: "usage: adb [OPTION...] COMMAND...",
    exe: function (args) {
        var information = "";
        if (args[1] && args[1] == "devices") {
            if (devicestatus === 'system') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;device<br>&nbsp;";
            } else if (devicestatus === 'recovery') {
                information += "a9d45561&nbsp;&nbsp;&nbsp;&nbsp;recovery<br>&nbsp;";
            } else {
                information += "&nbsp;";
            }
        } else if (args[1] && args[1] == "--help") {
            information += "usage: adb [OPTION...] COMMAND...<br><br>&nbsp;reboot [bootloader/fastboot/recovery]<br>&nbsp;devices<br>&nbsp;--help";
        } else if (args[1] && args[1] == "reboot") {
            if (!args[2]) {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'system'; 
                }
            } else if (args[2] && args[2] == "bootloader") {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'bootloader'; 
                }  
            } else if (args[2] && args[2] == "fastboot") {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'fastbootd'; 
                }
            } else if (args[2] && args[2] == "recovery") {
                if (devicestatus === 'bootloader') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'fastbootd') {
                    information += "adb: No connected devices found.";
                } else if (devicestatus === 'system') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                } else if (devicestatus === 'recovery') {
                    information += "Rebooting";
                    information += "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;OKAY [  0.001s]";
                    information += "<br>Finished. Total time: 0.051s";
                    devicestatus = 'recovery';
                }
            } else {
                information += "adb: usage: no command";
            }
        } else {
            information += "adb: usage: no command";
        }
        return information;
    }
}

/**
 * magiskboot
 **/
customCommands.magiskboot = {
    about: "usage: magiskboot [action] [args...]",
    exe: function (args) {
        var information = "";
        var result = "";
        if (args[1] && args[1] == "unpack") {
            if (args[2]) {
                var result = term.catFile(args[2]);
            }
            if (args[2] && args[2] == "boot-official.img" && result != false) {
                information += "Parsing boot image: [boot-official.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[15871933]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[gzip]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "ksu-10581-Image-android12-5.10.81_2022-03-boot-gz.img" && result != false) {
                information += "Parsing boot image: [ksu-10581-Image-android12-5.10.81_2022-03-boot-gz.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[15871933]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[gzip]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "ksu-10581-Image-android12-5.10.81_2022-03-boot-lz4.img" && result != false) {
                information += "Parsing boot image: [ksu-10581-Image-android12-5.10.81_2022-03-boot-lz4.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[18141752]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_lg]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "ksu-10581-Image-android12-5.10.81_2022-03-boot.img" && result != false) {
                information += "Parsing boot image: [ksu-10581-Image-android12-5.10.81_2022-03-boot.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[37331556]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[1380084]";
                information += "<br>OS_VERSION&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[12.0.0]";
                information += "<br>OS_PATCH_LEVEL&nbsp;&nbsp;[2022-03]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[raw]";
                information += "<br>RAMDISK_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[lz4_legacy]";
                information += "<br>VBMETA";
            } else if (args[2] && args[2] == "ksu-10581-Image-android13-5.10.107_2022-05-boot.img" && result != false) {
                information += "Parsing boot image: [ksu-10581-Image-android13-5.10.107_2022-05-boot.img]";
                information += "<br>HEADER_VER&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4]";
                information += "<br>KERNEL_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[43387204]";
                information += "<br>RAMDISK_SZ&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0]";
                information += "<br>PAGESIZE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[4096]";
                information += "<br>CMDLINE&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[]";
                information += "<br>KERNEL_FMT&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[raw]";
                information += "<br>VBMETA";
            } else if (!args[2]) {
                information += "magiskboot: Please choose file which you need to unpack.";
            } else {
                information += "magiskboot: No such file or directory.";
            }
        } else if (!args[1] || args[1] == "-h") {
            information += "MagiskBoot - Boot Image Modification Tool";
            information += "<br><br>Usage: ./magiskboot <action> [args...]";
            information += "<br><br>Supported actions:";
            information += "<br>&nbsp;&nbsp;unpack [file]";
            information += "<br>&nbsp;&nbsp;-h";
        } else {
            information += "magiskboot: No such option.";
        }
        return information;
    }
}

/**
 * whoami
 **/
customCommands.whoami = {
    about: "Usage: whoami [OPTION]... Please enter '--help' to get it.",
    exe: function (args) {
        var information = "";
        if (args[1] && args[1] == "--help") {
            information += "Usage: whoami [OPTION]...";
            information += "<br>Print the user name associated with the current effective user ID.";
            information += "<br>Same as id -un.";
            information += "<br><br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;--help&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;display this help and exit";
            information += "<br>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;--version&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;output version information and exit";
            information += "<br><br>GNU coreutils online help: (https://www.gnu.org/software/coreutils/)";
            information += "<br>Report any translation bugs to (https://translationproject.org/team/)";
            information += "<br>Full documentation (https://www.gnu.org/software/coreutils/whoami)";
            information += "<br>or available locally via: info '(coreutils) whoami invocation'";
        } else if (args[1] && args[1] == "--version") {
            information += "whoami (GNU coreutils) 9.1<br>Copyright (C) 2022 Free Software Foundation, Inc.";
            information += "<br>License GPLv3+: GNU GPL version 3 or later (https://gnu.org/licenses/gpl.html).";
            information += "<br>This is free software: you are free to change and redistribute it.";
            information += "<br>There is NO WARRANTY, to the extent permitted by law.";
            information += "<br><br>Written by Richard Mlynarik.";
        } else if (!args[1]) {
            information += "root";
        } else {
            information += "whoami: No such options!"
        }
        return information;
    }
}

/**
 * Print a simple message.
 **/
customCommands.secret = {
    about: "secret<br>&nbsp;&nbsp;A command that is not listed in the help.",  // Help text for this command.
    hidden: true,                                                               // Whether to hide this command from the help list.
    exe: function () {                                                          // Executed for this command.
        return "The password is: goldfish";
    }
};

// Use the commands in this file, to extend the built-in commands:
customCommands.dh = {
    about: "dh<br>&nbsp;&nbsp;Open https://tx.kun9.cc/ in a new window.",
    exe: function (args) {
        window.open("https://tx.kun9.cc/", "_blank");
        return "Opening https://tx.kun9.cc/ in a new window...";
    }
};

customCommands.cesu = {
    about: "cesu<br>&nbsp;&nbsp;Open the network speed test page in a new window.",
    exe: function (args) {
        window.open("/cesu/", "_blank");
        return "Opening speed test page in a new window...";
    }
};

/* ============================================================
 * Linux 学习环境 —— 虚拟文件系统 + 常用命令集
 * ============================================================ */
var linuxFS = (function () {
  function parseFS(xml) {
    var root = { type: "d", name: "/", path: "/", children: {} };
    var stack = [root];
    var re = /<([\/]?)(contents|d|f|c)([^>]*)>/g, m;
    while ((m = re.exec(xml)) !== null) {
      var closing = m[1] === "/", tag = m[2], attrs = m[3];
      if (tag === "contents") {
        var end = xml.indexOf("</contents>", re.lastIndex);
        stack[stack.length - 1].contents = xml.slice(re.lastIndex, end);
        re.lastIndex = end + 11;
        continue;
      }
      if (closing) {
        var top = stack[stack.length - 1];
        if (tag === "d" || (tag === "f" && top && top.type === "f")) stack.pop();
        continue;
      }
      var nm = attrs.match(/name='([^']*)'/), pm = attrs.match(/path='([^']*)'/);
      if (!nm) continue;
      if (tag === "d") {
        var dir = { type: "d", name: nm[1], path: pm[1], children: {}, mode: "drwxr-xr-x", owner: "root" };
        stack[stack.length - 1].children[nm[1]] = dir;
        stack.push(dir);
      } else if (tag === "f") {
        var fileNode = { type: "f", name: nm[1], path: pm[1], contents: "", mode: "-rw-r--r--", owner: "root" };
        stack[stack.length - 1].children[nm[1]] = fileNode;
        stack.push(fileNode);
      }
    }
    return root;
  }

    var root = parseFS(originalFilesystem);
    // unwrap: the first <d> is the real root, attached as child "/" of the phantom wrapper
    if (root.children["/"] && Object.keys(root.children).length === 1) root = root.children["/"];
    var cwd = "/";

  function resolve(p) {
    if (!p || p === "~") p = "/";
    var abs = p.charAt(0) === "/";
    var parts = (abs ? p : cwd + "/" + p).split("/"), out = [];
    for (var i = 0; i < parts.length; i++) {
      var seg = parts[i];
      if (seg === "" || seg === ".") continue;
      if (seg === "..") out.pop(); else out.push(seg);
    }
    return "/" + out.join("/");
  }

  function nodeAt(p) {
    var node = root;
    var parts = p.split("/").filter(function (s) { return s !== ""; });
    for (var i = 0; i < parts.length; i++) {
      if (node.type !== "d") return null;
      node = node.children[parts[i]];
      if (!node) return null;
    }
    return node;
  }

  function parentOf(p) {
    var parts = p.split("/").filter(function (s) { return s !== ""; });
    parts.pop();
    return "/" + parts.join("/");
  }

  function baseName(p) {
    var parts = p.split("/").filter(function (s) { return s !== ""; });
    return parts.length ? parts[parts.length - 1] : "/";
  }

  function writeFile(p, content, append) {
    var dirPath = parentOf(p), name = baseName(p);
    var dir = nodeAt(dirPath);
    if (!dir || dir.type !== "d") return "cannot write";
    var node = dir.children[name];
    if (append && node && node.type === "f") node.contents += (node.contents ? "\n" : "") + content;
    else if (node && node.type === "d") return "is a directory";
    else dir.children[name] = { type: "f", name: name, path: p, contents: content, mode: "-rw-r--r--", owner: "root" };
    return true;
  }

  function sizeOf(node) {
    if (node.type === "f") return node.contents.length;
    var s = 4096;
    for (var k in node.children) s += sizeOf(node.children[k]);
    return s;
  }

  function syncPrompt(p) {
    try { window.term.path = p; } catch (e) {}
    try { Terminal.path = p; } catch (e) {}
  }

  return {
    root: root, cwd: cwd, resolve: resolve, nodeAt: nodeAt,
    parentOf: parentOf, baseName: baseName, writeFile: writeFile, sizeOf: sizeOf,
    setCwd: function (p) { cwd = p; syncPrompt(p); },
    getCwd: function () { return cwd; },
    touch: function (p) {
      var node = nodeAt(p);
      if (node) return true;
      var dirPath = parentOf(p), name = baseName(p), dir = nodeAt(dirPath);
      if (!dir || dir.type !== "d") return "cannot touch";
      dir.children[name] = { type: "f", name: name, path: p, contents: "", mode: "-rw-r--r--", owner: "root" };
      return true;
    },
    mkdir: function (p) {
      var node = nodeAt(p);
      if (node) return "cannot create";
      var dirPath = parentOf(p), name = baseName(p), dir = nodeAt(dirPath);
      if (!dir || dir.type !== "d") return "cannot create";
      dir.children[name] = { type: "d", name: name, path: p, children: {}, mode: "drwxr-xr-x", owner: "root" };
      return true;
    },
    mkdirP: function (p) {
      var parts = p.split("/").filter(function (s) { return s !== ""; });
      var node = root, cur = "";
      for (var i = 0; i < parts.length; i++) {
        cur += "/" + parts[i];
        if (!node.children[parts[i]]) node.children[parts[i]] = { type: "d", name: parts[i], path: cur, children: {}, mode: "drwxr-xr-x", owner: "root" };
        node = node.children[parts[i]];
        if (node.type !== "d") return "not a directory";
      }
      return true;
    },
    deleteNode: function (p) {
      var dirPath = parentOf(p), name = baseName(p), dir = nodeAt(dirPath);
      if (!dir || !dir.children[name]) return "No such file or directory";
      delete dir.children[name];
      return true;
    },
    moveNode: function (src, dst) {
      var node = nodeAt(src);
      if (!node) return "No such file or directory";
      var err = linuxFS.deleteNode(src);
      if (err) return err;
      var dstPath = resolve(dst), dstNode = nodeAt(dstPath);
      var target;
      if (dstNode && dstNode.type === "d") target = dstNode;
      else target = { type: "d", name: baseName(dstPath), path: dstPath, children: {}, mode: "drwxr-xr-x", owner: "root" };
      if (!nodeAt(parentOf(dstPath)) && dstNode && dstNode.type !== "d") {
        // ensure parent exists when creating new
      }
      var parent = nodeAt(parentOf(dstNode && dstNode.type === "d" ? dstPath : dstPath));
      if (!parent) {
        // fallback: place at resolved location
      }
      if (dstNode && dstNode.type === "d") { node.path = dstPath + "/" + node.name; dstNode.children[node.name] = node; return true; }
      var dp = parentOf(dstPath), dn = baseName(dstPath), d = nodeAt(dp);
      if (!d) return "No such file or directory";
      node.name = dn; node.path = dstPath;
      d.children[dn] = node;
      return true;
    },
    copyNode: function (src, dst) {
      var node = nodeAt(src);
      if (!node) return "No such file or directory";
      function clone(n) {
        var c = { type: n.type, name: n.name, path: n.path, mode: n.mode, owner: n.owner };
        if (n.type === "f") c.contents = n.contents;
        else { c.children = {}; for (var k in n.children) c.children[k] = clone(n.children[k]); }
        return c;
      }
      var dstPath = resolve(dst), dstNode = nodeAt(dstPath);
      if (dstNode && dstNode.type === "d") {
        dstNode.children[node.name] = clone(node);
        return true;
      }
      var dp = parentOf(dstPath), dn = baseName(dstPath), d = nodeAt(dp);
      if (!d) return "No such file or directory";
      var c = clone(node); c.name = dn; c.path = dstPath;
      d.children[dn] = c;
      return true;
    },
    setMode: function (p, mode) { var n = nodeAt(p); if (n) n.mode = mode; return true; },
    setOwner: function (p, owner) { var n = nodeAt(p); if (n) n.owner = owner; return true; }
  };
})();

/* ---------- 基础导航 ---------- */
customCommands.pwd = {
    about: "pwd<br>&nbsp;&nbsp;Print the name of the current working directory.",
    exe: function () { return linuxFS.getCwd(); }
};

customCommands.cd = {
    about: "cd [directory]<br>&nbsp;&nbsp;Change the current directory.",
    exe: function (a) {
        var target = linuxFS.getCwd();
        var positional = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (positional.length) target = positional[positional.length - 1];
        var node = linuxFS.nodeAt(linuxFS.resolve(target));
        if (!node) return "cd: " + target + ": No such file or directory";
        if (node.type !== "d") return "cd: " + target + ": Not a directory";
        linuxFS.setCwd(linuxFS.resolve(target));
        return "";
    }
};

customCommands.ls = {
    about: "ls [-l] [-a] [file...]<br>&nbsp;&nbsp;List directory contents.",
    exe: function (a) {
        var long = false, all = false, files = [];
        a.forEach(function (x) {
            if (x === "-l") long = true;
            else if (x === "-a" || x === "-la" || x === "-al") { long = true; all = true; }
            else if (x.charAt(0) !== "-") files.push(x);
        });
        var target = linuxFS.getCwd();
        if (files.length) target = linuxFS.resolve(files[0]);
        var node = linuxFS.nodeAt(target);
        if (!node) return "ls: cannot access '" + files[0] + "': No such file or directory";
        if (node.type === "f") return node.name;
        var names = Object.keys(node.children).sort();
        if (!all) names = names.filter(function (n) { return n.charAt(0) !== "."; });
        if (!names.length) return "";
        if (long) {
            var out = [];
            names.forEach(function (n) {
                var c = node.children[n];
                var size = c.type === "f" ? c.contents.length : 4096;
                var sizeStr = size < 1024 ? size + "" : (size / 1024).toFixed(1) + "K";
                out.push(c.mode + "  1 " + (c.owner || "root") + " " + c.owner + "  " + sizeStr.padStart(6) + " Dec 26 00:00 " + n);
            });
            return out.join("<br>");
        }
        return names.join("&nbsp;&nbsp;");
    }
};

/* ---------- 文件查看与编辑 ---------- */
customCommands.cat = {
    about: "cat [-n] [file...]<br>&nbsp;&nbsp;Concatenate files and print on the standard output.",
    exe: function (a) {
        var numbering = false, files = [];
        a.forEach(function (x) { if (x === "-n") numbering = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "cat: missing operand";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("cat: " + f + ": No such file or directory"); return; }
            if (node.type === "d") { out.push("cat: " + f + ": Is a directory"); return; }
            var lines = node.contents.split("\n");
            if (numbering) lines = lines.map(function (l, i) { return String(i + 1).padStart(6) + "\t" + l; });
            out.push(lines.join("\n"));
        });
        return out.join("\n");
    }
};

customCommands.echo = {
    about: "echo [string]<br>&nbsp;&nbsp;Display a line of text. Use '> file' or '>> file' to write to a file.",
    exe: function (a) {
        var text = a.slice(), append = false, fname = null;
        var ggt = text.indexOf(">>");
        var gt = text.indexOf(">");
        if (ggt >= 0 && text[ggt + 1]) { fname = text[ggt + 1]; append = true; text = text.slice(0, ggt); }
        else if (gt >= 0 && text[gt + 1]) { fname = text[gt + 1]; text = text.slice(0, gt); }
        var line = text.join(" ");
        if (fname) {
            var err = linuxFS.writeFile(linuxFS.resolve(fname), line, append);
            if (err && err !== true) return "bash: " + fname + ": " + err;
            return "";
        }
        return line;
    }
};

customCommands.head = {
    about: "head [-n N] [file...]<br>&nbsp;&nbsp;Output the first part of files.",
    exe: function (a) {
        var n = 10, files = [], i, x;
        for (i = 0; i < a.length; i++) {
            x = a[i];
            if (x === "-n") n = parseInt(a[++i], 10);
            else if (x.charAt(0) !== "-") files.push(x);
        }
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("head: cannot open '" + f + "' for reading: No such file or directory"); return; }
            if (node.type === "d") { out.push(f + ": Is a directory"); return; }
            out.push(node.contents.split("\n").slice(0, n).join("\n"));
        });
        return out.join("\n");
    }
};

customCommands.tail = {
    about: "tail [-n N] [file...]<br>&nbsp;&nbsp;Output the last part of files.",
    exe: function (a) {
        var n = 10, files = [], i, x;
        for (i = 0; i < a.length; i++) {
            x = a[i];
            if (x === "-n") n = parseInt(a[++i], 10);
            else if (x.charAt(0) !== "-") files.push(x);
        }
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("tail: cannot open '" + f + "' for reading: No such file or directory"); return; }
            if (node.type === "d") { out.push(f + ": Is a directory"); return; }
            out.push(node.contents.split("\n").slice(-n).join("\n"));
        });
        return out.join("\n");
    }
};

customCommands.wc = {
    about: "wc [-l] [-w] [-c] [file...]<br>&nbsp;&nbsp;Count lines, words, and bytes.",
    exe: function (a) {
        var flags = { l: false, w: false, c: false }, files = [];
        a.forEach(function (x) {
            if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if ("lwc".indexOf(c) >= 0) flags[c] = true; });
            else files.push(x);
        });
        if (!flags.l && !flags.w && !flags.c) { flags.l = flags.w = flags.c = true; }
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("wc: " + f + ": No such file or directory"); return; }
            var t = node.contents;
            var lc = t === "" ? 0 : t.split("\n").length - (t.slice(-1) === "\n" ? 1 : 0);
            var wc = t === "" ? 0 : t.split(/\s+/).filter(function (s) { return s !== ""; }).length;
            var parts = [];
            if (flags.l) parts.push(String(lc));
            if (flags.w) parts.push(String(wc));
            if (flags.c) parts.push(String(t.length));
            parts.push(f);
            out.push(parts.join(" "));
        });
        return out.join("<br>");
    }
};

customCommands.stat = {
    about: "stat [file]<br>&nbsp;&nbsp;Display file or file system status.",
    exe: function (a) {
        var f = a[0] || ".";
        var node = linuxFS.nodeAt(linuxFS.resolve(f));
        if (!node) return "stat: cannot stat '" + f + "': No such file or directory";
        var size = node.type === "f" ? node.contents.length : 4096;
        return "  File: " + (node.path || linuxFS.resolve(f)) + "<br>" +
            "  Size: " + size + "\t\tBlocks: 8\t\tIO Block: 4096\t" + (node.type === "f" ? "regular file" : "directory") + "<br>" +
            "Device: 0,5\tInode: 1234567\tLinks: 1<br>" +
            "Access: (" + node.mode + ")\tUid: 0\tGid: 0<br>" +
            "Access: 2026-12-26 00:00:00.000000000 +0800<br>" +
            "Modify: 2026-12-26 00:00:00.000000000 +0800<br>" +
            "Change: 2026-12-26 00:00:00.000000000 +0800";
    }
};

customCommands.file = {
    about: "file [file...]<br>&nbsp;&nbsp;Determine file type.",
    exe: function (a) {
        var out = [];
        (a.length ? a : ["."]).forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push(f + ": cannot open (No such file or directory)"); return; }
            var name = node.name, type = "data";
            if (name.match(/\.txt$/)) type = "ASCII text";
            else if (name.match(/\.md$/)) type = "ASCII text";
            else if (name.match(/\.jpeg?$/i)) type = "JPEG image data";
            else if (name.match(/\.img$/)) type = "data";
            else if (node.type === "d") type = "directory";
            out.push(f + ": " + type);
        });
        return out.join("<br>");
    }
};

customCommands.diff = {
    about: "diff [file1] [file2]<br>&nbsp;&nbsp;Compare files line by line.",
    exe: function (a) {
        if (a.length < 2) return "diff: missing operand";
        var n1 = linuxFS.nodeAt(linuxFS.resolve(a[0])), n2 = linuxFS.nodeAt(linuxFS.resolve(a[1]));
        if (!n1 || !n2) return "diff: " + a[0] + " or " + a[1] + ": No such file or directory";
        if (n1.type === "d" || n2.type === "d") return "diff: " + a[0] + ": Is a directory";
        var l1 = n1.contents.split("\n"), l2 = n2.contents.split("\n"), out = [];
        var max = Math.max(l1.length, l2.length);
        for (var i = 0; i < max; i++) {
            var x = l1[i], y = l2[i];
            if (x !== y) {
                if (x !== undefined) out.push("< " + x);
                if (y !== undefined) out.push("> " + y);
            }
        }
        return out.length ? out.join("<br>") : "";
    }
};

/* ---------- 查找与搜索 ---------- */
customCommands.find = {
    about: "find [path] [-name pattern] [-type f|d]<br>&nbsp;&nbsp;Search for files in the directory hierarchy.",
    exe: function (a) {
        var path = "/", namePat = null, type = null;
        for (var i = 0; i < a.length; i++) {
            var x = a[i];
            if (x === "-name") namePat = a[++i];
            else if (x === "-type") type = a[++i];
            else if (x.charAt(0) !== "-") path = x;
        }
        var node = linuxFS.nodeAt(linuxFS.resolve(path));
        if (!node) return "find: '" + path + "': No such file or directory";
        var out = [];
        (function walk(n, p) {
            if (n.type === "d") {
                if (p !== "/") out.push(p);
                Object.keys(n.children).sort().forEach(function (c) { walk(n.children[c], p + "/" + c); });
            } else if (!type || type === "f") {
                out.push(p);
            }
        })(node, path === "/" ? "/" : path);
        if (namePat) {
            var globRe = new RegExp("^" + namePat.replace(/[.+^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$");
            out = out.filter(function (p) { return globRe.test(p.split("/").pop()); });
        }
        return out.join("<br>");
    }
};

customCommands.grep = {
    about: "grep [-i] [-n] [-r] pattern [file...]<br>&nbsp;&nbsp;Print lines matching a pattern.",
    exe: function (a) {
        var flags = { i: false, n: false, r: false }, pos = [];
        a.forEach(function (x) {
            if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if ("inr".indexOf(c) >= 0) flags[c] = true; });
            else pos.push(x);
        });
        if (pos.length < 2) return "grep: usage: grep [-i] [-n] [-r] pattern [file...]";
        var pat = pos[0], files = pos.slice(1), re;
        try { re = flags.i ? new RegExp(pat, "i") : new RegExp(pat); }
        catch (e) { return "grep: invalid pattern"; }
        var out = [];
        function scan(p, node) {
            if (node.type === "d") {
                if (!flags.r) return;
                Object.keys(node.children).sort().forEach(function (c) { scan(p + "/" + c, node.children[c]); });
                return;
            }
            node.contents.split("\n").forEach(function (l, i) {
                if (re.test(l)) {
                    var prefix = "";
                    if (flags.n) prefix += (i + 1) + ":";
                    if (files.length > 1) prefix += p + ":";
                    out.push(prefix + l);
                }
            });
        }
        if (!files.length) return "grep: no files";
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("grep: " + f + ": No such file or directory"); return; }
            scan(linuxFS.resolve(f), node);
        });
        return out.join("<br>");
    }
};

customCommands.which = {
    about: "which [command...]<br>&nbsp;&nbsp;Show the full path of commands.",
    exe: function (a) {
        var out = [];
        a.forEach(function (c) {
            if (commands[c.toLowerCase()]) out.push("/usr/bin/" + c);
            else out.push("which: no " + c + " in (/usr/bin:/bin)");
        });
        return out.join("<br>");
    }
};

/* ---------- 文件管理 ---------- */
customCommands.touch = {
    about: "touch [file...]<br>&nbsp;&nbsp;Change file timestamps or create empty files.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "touch: missing file operand";
        var err = "";
        files.forEach(function (f) {
            var e = linuxFS.touch(linuxFS.resolve(f));
            if (e !== true) err += "touch: cannot touch '" + f + "': " + e + "<br>";
        });
        return err || "";
    }
};

customCommands.mkdir = {
    about: "mkdir [-p] [dir...]<br>&nbsp;&nbsp;Create directories.",
    exe: function (a) {
        var parents = false, files = [];
        a.forEach(function (x) { if (x === "-p") parents = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "mkdir: missing operand";
        var err = "";
        files.forEach(function (f) {
            var e = parents ? linuxFS.mkdirP(linuxFS.resolve(f)) : linuxFS.mkdir(linuxFS.resolve(f));
            if (e !== true) err += "mkdir: cannot create directory '" + f + "': " + e + "<br>";
        });
        return err || "";
    }
};

customCommands.rmdir = {
    about: "rmdir [dir...]<br>&nbsp;&nbsp;Remove empty directories.",
    exe: function (a) {
        var out = [];
        a.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("rmdir: failed to remove '" + f + "': No such file or directory"); return; }
            if (node.type !== "d") { out.push("rmdir: failed to remove '" + f + "': Not a directory"); return; }
            if (Object.keys(node.children).length) { out.push("rmdir: failed to remove '" + f + "': Directory not empty"); return; }
            linuxFS.deleteNode(linuxFS.resolve(f));
        });
        return out.join("<br>");
    }
};

customCommands.rm = {
    about: "rm [-r] [-f] [file...]<br>&nbsp;&nbsp;Remove files or directories.",
    exe: function (a) {
        var recursive = false, force = false, files = [];
        a.forEach(function (x) {
            if (x === "-r" || x === "-R" || x === "-rf" || x === "-fr") { recursive = true; force = true; }
            else if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if (c === "r" || c === "R") recursive = true; if (c === "f") force = true; });
            else files.push(x);
        });
        if (!files.length) return "rm: missing operand";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { if (!force) out.push("rm: cannot remove '" + f + "': No such file or directory"); return; }
            if (node.type === "d" && !recursive) { out.push("rm: cannot remove '" + f + "': Is a directory"); return; }
            linuxFS.deleteNode(linuxFS.resolve(f));
        });
        return out.join("<br>");
    }
};

customCommands.cp = {
    about: "cp [-r] [source...] [destination]<br>&nbsp;&nbsp;Copy files and directories.",
    exe: function (a) {
        var recursive = false, files = [];
        a.forEach(function (x) { if (x === "-r" || x === "-R") recursive = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (files.length < 2) return "cp: missing destination file operand after '" + (files[0] || "") + "'";
        var dst = files.pop(), out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("cp: cannot stat '" + f + "': No such file or directory"); return; }
            if (node.type === "d" && !recursive) { out.push("cp: -r not specified; omitting directory '" + f + "'"); return; }
            var e = linuxFS.copyNode(linuxFS.resolve(f), dst);
            if (e !== true) out.push("cp: cannot copy '" + f + "': " + e);
        });
        return out.join("<br>");
    }
};

customCommands.mv = {
    about: "mv [source...] [destination]<br>&nbsp;&nbsp;Move or rename files.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (files.length < 2) return "mv: missing destination file operand after '" + (files[0] || "") + "'";
        var dst = files.pop(), out = [];
        files.forEach(function (f) {
            var e = linuxFS.moveNode(linuxFS.resolve(f), dst);
            if (e !== true) out.push("mv: cannot move '" + f + "': " + e);
        });
        return out.join("<br>");
    }
};

customCommands.ln = {
    about: "ln [-s] [target] [linkname]<br>&nbsp;&nbsp;Create links to files.",
    exe: function (a) {
        var symbolic = false, pos = [];
        a.forEach(function (x) { if (x === "-s") symbolic = true; else if (x.charAt(0) !== "-") pos.push(x); });
        if (pos.length < 2) return "ln: missing destination operand after '" + (pos[0] || "") + "'";
        return (symbolic ? "created symlink " : "created hard link ") + pos[1] + " -> " + pos[0] + " (simulated)";
    }
};

customCommands.tree = {
    about: "tree [path]<br>&nbsp;&nbsp;List directory contents in a tree-like format.",
    exe: function (a) {
        var path = linuxFS.getCwd();
        var arg = a.filter(function (x) { return x.charAt(0) !== "-"; })[0];
        if (arg) path = arg;
        var node = linuxFS.nodeAt(linuxFS.resolve(path));
        if (!node) return "tree: '" + path + "': No such file or directory";
        if (node.type !== "d") return node.name;
        var lines = [path === "/" ? "/" : path];
        (function walk(n, prefix) {
            var names = Object.keys(n.children).sort();
            names.forEach(function (name, i) {
                var child = n.children[name];
                var last = i === names.length - 1;
                lines.push(prefix + (last ? "└── " : "├── ") + name + (child.type === "d" ? "/" : ""));
                if (child.type === "d") walk(child, prefix + (last ? "    " : "│   "));
            });
        })(node, "");
        return lines.join("<br>");
    }
};

/* ---------- 文本处理 ---------- */
customCommands.sort = {
    about: "sort [-n] [-r] [-u] [file...]<br>&nbsp;&nbsp;Sort lines of text files.",
    exe: function (a) {
        var flags = { n: false, r: false, u: false }, files = [];
        a.forEach(function (x) {
            if (x.charAt(0) === "-") x.slice(1).split("").forEach(function (c) { if ("nru".indexOf(c) >= 0) flags[c] = true; });
            else files.push(x);
        });
        if (!files.length) return "sort: no files";
        var lines = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) return;
            lines = lines.concat(node.contents.split("\n"));
        });
        lines.sort(function (x, y) {
            if (flags.n) {
                var nx = parseFloat(x), ny = parseFloat(y);
                if (!isNaN(nx) && !isNaN(ny)) return (nx - ny) * (flags.r ? -1 : 1);
            }
            return flags.r ? (y < x ? -1 : y > x ? 1 : 0) : (x < y ? -1 : x > y ? 1 : 0);
        });
        if (flags.u) {
            var seen = {}, out = [];
            lines.forEach(function (l) { if (!seen[l]) { seen[l] = 1; out.push(l); } });
            lines = out;
        }
        return lines.join("<br>");
    }
};

customCommands.uniq = {
    about: "uniq [-c] [file...]<br>&nbsp;&nbsp;Report or omit repeated lines.",
    exe: function (a) {
        var count = false, files = [];
        a.forEach(function (x) { if (x === "-c") count = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "uniq: no files";
        var lines = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (node) lines = lines.concat(node.contents.split("\n"));
        });
        var out = [], prev = null, c = 0;
        lines.forEach(function (l) {
            if (l === prev) c++;
            else {
                if (prev !== null) out.push((count ? c + " " : "") + prev);
                prev = l; c = 1;
            }
        });
        if (prev !== null) out.push((count ? c + " " : "") + prev);
        return out.join("<br>");
    }
};

customCommands.cut = {
    about: "cut [-d delim] [-f fields] [file...]<br>&nbsp;&nbsp;Select columns or fields from each line.",
    exe: function (a) {
        var delim = "\t", fields = null, files = [], i, x;
        for (i = 0; i < a.length; i++) {
            x = a[i];
            if (x === "-d") delim = a[++i];
            else if (x === "-f") fields = a[++i].split(",").map(Number);
            else if (x.charAt(0) !== "-") files.push(x);
        }
        if (!fields) return "cut: you must specify a list of bytes/characters or a list of fields";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("cut: " + f + ": No such file or directory"); return; }
            node.contents.split("\n").forEach(function (l) {
                var parts = delim === "\t" ? l.split("\t") : l.split(delim);
                out.push(fields.map(function (n) { return parts[n - 1] !== undefined ? parts[n - 1] : ""; }).join(delim));
            });
        });
        return out.join("<br>");
    }
};

customCommands.tr = {
    about: "tr [-d] SET1 SET2 [file...]<br>&nbsp;&nbsp;Translate or delete characters.",
    exe: function (a) {
        var del = false, positional = [];
        a.forEach(function (x) {
            if (x === "-d") del = true;
            else if (x.charAt(0) !== "-") positional.push(x);
        });
        var s1 = positional[0] || "", s2 = positional[1] || "";
        var files = positional.slice(2);
        function expand(s) {
            return s.replace(/([a-z])-([a-z])/g, function (m, a1, b1) {
                var r = "";
                for (var c = a1.charCodeAt(0); c <= b1.charCodeAt(0); c++) r += String.fromCharCode(c);
                return r;
            });
        }
        s1 = expand(s1); s2 = expand(s2);
        var map = {};
        for (var j = 0; j < Math.max(s1.length, s2.length); j++) map[s1[j]] = s2[j] !== undefined ? s2[j] : s1[j];
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) return;
            node.contents.split("\n").forEach(function (l) {
                var r = "";
                for (var i = 0; i < l.length; i++) {
                    var ch = l[i];
                    if (map[ch] !== undefined) r += del ? "" : map[ch];
                    else r += ch;
                }
                out.push(r);
            });
        });
        return out.join("<br>");
    }
};

customCommands.rev = {
    about: "rev [file...]<br>&nbsp;&nbsp;Reverse lines character by character.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "rev: no files";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("rev: " + f + ": No such file or directory"); return; }
            out.push(node.contents.split("\n").map(function (l) { return l.split("").reverse().join(""); }).join("\n"));
        });
        return out.join("<br>");
    }
};

customCommands.tac = {
    about: "tac [file...]<br>&nbsp;&nbsp;Reverse lines of a file.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "tac: no files";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("tac: " + f + ": No such file or directory"); return; }
            out.push(node.contents.split("\n").reverse().join("\n"));
        });
        return out.join("<br>");
    }
};

customCommands.nl = {
    about: "nl [file...]<br>&nbsp;&nbsp;Number the lines of a file.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "nl: no files";
        var out = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (!node) { out.push("nl: " + f + ": No such file or directory"); return; }
            out.push(node.contents.split("\n").map(function (l, i) { return String(i + 1).padStart(6) + "\t" + l; }).join("\n"));
        });
        return out.join("<br>");
    }
};

customCommands.column = {
    about: "column [-t] [file...]<br>&nbsp;&nbsp;Create a table from input.",
    exe: function (a) {
        var table = false, files = [];
        a.forEach(function (x) { if (x === "-t") table = true; else if (x.charAt(0) !== "-") files.push(x); });
        if (!files.length) return "column: no files";
        var rows = [];
        files.forEach(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            if (node) node.contents.split("\n").forEach(function (l) { if (l.trim() !== "") rows.push(l.split(/\s+/)); });
        });
        if (!table) return rows.map(function (r) { return r.join(" "); }).join("<br>");
        var cols = Math.max.apply(null, rows.map(function (r) { return r.length; }));
        var widths = [];
        for (var i = 0; i < cols; i++) widths[i] = Math.max.apply(null, rows.map(function (r) { return (r[i] || "").length; }).concat([0]));
        return rows.map(function (r) {
            var line = [];
            for (var j = 0; j < cols; j++) line.push((r[j] || "").padEnd(widths[j]));
            return line.join("  ");
        }).join("<br>");
    }
};

customCommands.paste = {
    about: "paste [file...]<br>&nbsp;&nbsp;Merge lines of files.",
    exe: function (a) {
        var files = a.filter(function (x) { return x.charAt(0) !== "-"; });
        if (!files.length) return "paste: no files";
        var lines = files.map(function (f) {
            var node = linuxFS.nodeAt(linuxFS.resolve(f));
            return node ? node.contents.split("\n") : [];
        });
        var max = Math.max.apply(null, lines.map(function (l) { return l.length; }));
        var out = [];
        for (var i = 0; i < max; i++) {
            out.push(lines.map(function (l) { return l[i] || ""; }).join("\t"));
        }
        return out.join("<br>");
    }
};

customCommands.seq = {
    about: "seq LAST<br>&nbsp;&nbsp;Print numbers from 1 to LAST.",
    exe: function (a) {
        var last = parseInt(a[0], 10), step = a[1] ? parseFloat(a[1]) : 1;
        if (isNaN(last)) return "seq: missing operand";
        var out = [];
        for (var i = 1; i <= last; i += step) out.push(i % 1 === 0 ? String(i) : String(i));
        return out.join("<br>");
    }
};

customCommands.factor = {
    about: "factor [number]<br>&nbsp;&nbsp;Print the prime factors of a number.",
    exe: function (a) {
        var n = parseInt(a[0], 10);
        if (isNaN(n) || n < 2) return "Usage: factor [number]";
        var factors = [], d = 2;
        while (n > 1) {
            while (n % d === 0) { factors.push(d); n /= d; }
            d++;
            if (d * d > n && n > 1) { factors.push(n); break; }
        }
        return n + ": " + factors.join(" ");
    }
};

customCommands.tty = {
    about: "tty<br>&nbsp;&nbsp;Print the file name of the terminal.",
    exe: function () { return "/dev/pts/0"; }
};

/* ---------- 权限管理 ---------- */
customCommands.chmod = {
    about: "chmod [MODE] [file...]<br>&nbsp;&nbsp;Change file mode bits.",
    exe: function (a) {
        var mode = a[0], files = a.slice(1);
        if (!files.length || !mode) return "chmod: missing operand";
        if (!/^[d-][rwxsStT-]{9}$/.test(mode) && !/^[0-7]{3,4}$/.test(mode)) return "chmod: invalid mode: '" + mode + "'";
        files.forEach(function (f) { linuxFS.setMode(linuxFS.resolve(f), mode); });
        return "";
    }
};

customCommands.chown = {
    about: "chown [owner] [file...]<br>&nbsp;&nbsp;Change file owner.",
    exe: function (a) {
        var owner = a[0], files = a.slice(1);
        if (!files.length || !owner) return "chown: missing operand";
        files.forEach(function (f) { linuxFS.setOwner(linuxFS.resolve(f), owner); });
        return "";
    }
};

/* ---------- 系统信息 ---------- */
customCommands.uname = {
    about: "uname [-a]<br>&nbsp;&nbsp;Print system information.",
    exe: function (a) {
        if (a.indexOf("-a") >= 0) return "Linux arch 5.10.81 #1 SMP PREEMPT Wed Mar 15 2022 x86_64 GNU/Linux";
        return "Linux";
    }
};

customCommands.hostname = {
    about: "hostname<br>&nbsp;&nbsp;Print the system's host name.",
    exe: function () { return "arch"; }
};

customCommands.uptime = {
    about: "uptime<br>&nbsp;&nbsp;Tell how long the system has been running.",
    exe: function () {
        var d = new Date();
        var hh = String(d.getHours()).padStart(2, "0"), mm = String(d.getMinutes()).padStart(2, "0");
        return " " + hh + ":" + mm + " up 3 days,  4 users,  load average: 0.08, 0.12, 0.09";
    }
};

customCommands.date = {
    about: "date<br>&nbsp;&nbsp;Print the current date and time.",
    exe: function () { return new Date().toString(); }
};

customCommands.cal = {
    about: "cal [[month] year]<br>&nbsp;&nbsp;Print a calendar.",
    exe: function (a) {
        var now = new Date();
        var year = now.getFullYear(), month = now.getMonth() + 1;
        if (a.length >= 1) month = parseInt(a[0], 10);
        if (a.length >= 2) year = parseInt(a[1], 10);
        if (month < 1 || month > 12) return "cal: invalid month";
        var first = new Date(year, month - 1, 1);
        var days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
        var lead = first.getDay();
        var dim = new Date(year, month, 0).getDate();
        var lines = ["".padEnd(20), month + " " + year, days.map(function (d) { return d.padEnd(3); }).join("")];
        var row = "";
        for (var i = 0; i < lead; i++) row += "   ";
        for (var day = 1; day <= dim; day++) {
            row += String(day).padStart(3);
            if ((lead + day) % 7 === 0) { lines.push(row); row = ""; }
        }
        if (row.trim()) lines.push(row);
        return lines.join("<br>");
    }
};

customCommands.lscpu = {
    about: "lscpu<br>&nbsp;&nbsp;Display CPU architecture information.",
    exe: function () {
        return "Architecture:            x86_64<br>" +
            "  CPU op-mode(s):        32-bit, 64-bit<br>" +
            "  Address sizes:         48 bits physical, 48 bits virtual<br>" +
            "  Byte Order:            Little Endian<br>" +
            "CPU(s):                 8<br>" +
            "  On-line CPU(s) list:  0-7<br>" +
            "Vendor ID:              GenuineIntel<br>" +
            "  Model name:            Intel(R) Core(TM) i7-12700K<br>" +
            "    CPU family:          6<br>" +
            "    Model:                151<br>" +
            "    Thread(s) per core:  2<br>" +
            "    Core(s) per socket:  4<br>" +
            "    Socket(s):           1<br>" +
            "    Stepping:            2<br>" +
            "CPU max MHz:           5.0000 GHz<br>" +
            "CPU min MHz:           800.0000<br>" +
            "Virtualization:        VT-x<br>" +
            "L1d cache:             32K<br>" +
            "L1i cache:             48K<br>" +
            "L2 cache:              1.3M<br>" +
            "L3 cache:              24M<br>" +
            "NUMA node(s):          1<br>" +
            "NUMA node0 CPU(s):    0-7";
    }
};

customCommands.dmesg = {
    about: "dmesg<br>&nbsp;&nbsp;Print kernel messages.",
    exe: function () {
        return "[    0.000000] Linux version 5.10.81 (build@arch)<br>" +
            "[    0.120000] CPU: Intel(R) Core(TM) processor detected<br>" +
            "[    0.340000] KernelSU: init succeeded<br>" +
            "[    1.002000] EXT4-fs (sda1): mounted filesystem<br>" +
            "[    1.150000] systemd[1]: Detected architecture x86-64.";
    }
};

customCommands.free = {
    about: "free [-h]<br>&nbsp;&nbsp;Print amount of free and used memory.",
    exe: function () {
        return "               total        used        free      shared  buff/cache   available<br>" +
            "Mem:        15876MB      4210MB      8901MB       120MB      2765MB      10450MB<br>" +
            "Swap:       2048MB         0MB      2048MB";
    }
};

customCommands.df = {
    about: "df [-h]<br>&nbsp;&nbsp;Report file system disk space usage.",
    exe: function () {
        return "Filesystem     1K-blocks    Used Available Use% Mounted on<br>" +
            "rootfs            30720    8192     20480  29% /<br>" +
            "tmpfs            10240       0     10240   0% /dev/shm<br>" +
            "/dev/sda1         51200   30720     20480  60% /home";
    }
};

customCommands.du = {
    about: "du [-sh] [path]<br>&nbsp;&nbsp;Estimate file space usage.",
    exe: function (a) {
        var summary = false, human = false, path = linuxFS.getCwd();
        a.forEach(function (x) { if (x === "-s" || x === "-sh" || x === "-hs") summary = true; if (x === "-h" || x === "-sh" || x === "-hs") human = true; else if (x.charAt(0) !== "-") path = x; });
        var node = linuxFS.nodeAt(linuxFS.resolve(path));
        if (!node) return "du: cannot access '" + path + "': No such file or directory";
        function fmt(b) {
            if (!human) return Math.ceil(b / 1024) + "";
            if (b < 1048576) return (b / 1024).toFixed(1) + "K";
            return (b / 1048576).toFixed(1) + "M";
        }
        if (summary) return fmt(linuxFS.sizeOf(node)) + "\t" + path;
        var out = [];
        (function walk(n, p) {
            if (n.type === "d") {
                out.push(fmt(linuxFS.sizeOf(n)) + "\t" + p);
                Object.keys(n.children).sort().forEach(function (c) { walk(n.children[c], p === "/" ? "/" + c : p + "/" + c); });
            }
        })(node, path === "/" ? "/" : path);
        return out.join("<br>");
    }
};

customCommands.ps = {
    about: "ps [-ef]<br>&nbsp;&nbsp;Report a snapshot of current processes.",
    exe: function () {
        return "  PID TTY          TIME CMD<br>" +
            "    1 ?        00:00:02 systemd<br>" +
            "  512 pts/0    00:00:00 bash<br>" +
            "  780 pts/0    00:00:00 ps";
    }
};

customCommands.top = {
    about: "top<br>&nbsp;&nbsp;Display Linux processes (one-shot view).",
    exe: function () {
        return "top - 00:22:38 up 3 days,  4 users,  load average: 0.08, 0.12, 0.09<br>" +
            "Tasks:  87 total,   1 running,  86 sleeping,   0 stopped<br>" +
            "%Cpu(s):  3.2 us,  1.4 sy,  0.0 ni, 95.4 id<br>" +
            "MiB Mem :  15876.0 total,   8901.2 free,   4210.5 used<br>" +
            "  PID USER      PR  NI  VIRT  RES  SHR S %CPU %MEM     TIME+ COMMAND<br>" +
            "  512 root      20   0  1024M  128M   32M S  0.5  0.8   0:00.12 bash<br>" +
            "(press q to quit — simulated one-shot view)";
    }
};

customCommands.kill = {
    about: "kill [-SIGNAL] PID<br>&nbsp;&nbsp;Send a signal to a process.",
    exe: function (a) {
        if (!a.length) return "kill: usage: kill [-SIGNAL] PID";
        return "kill: (" + a[a.length - 1] + ") - No such process (simulated)";
    }
};

customCommands.users = {
    about: "users<br>&nbsp;&nbsp;Print the users currently logged in.",
    exe: function () { return "root"; }
};

customCommands.who = {
    about: "who<br>&nbsp;&nbsp;Show who is logged in.",
    exe: function () {
        return "root     pts/0        2026-12-25 23:50 (192.168.8.130)";
    }
};

customCommands.w = {
    about: "w<br>&nbsp;&nbsp;Show who is logged in and what they are doing.",
    exe: function () {
        return " 00:22:38 up 3 days,  4 users,  load average: 0.08, 0.12, 0.09<br>" +
            "USER     TTY      FROM             LOGIN@   IDLE   JCPU   PCPU WHAT<br>" +
            "root     pts/0    192.168.8.130    23:50    0.00s  0.05s  0.01s w";
    }
};

customCommands.id = {
    about: "id<br>&nbsp;&nbsp;Print user and group IDs.",
    exe: function () { return "uid=0(root) gid=0(root) groups=0(root)"; }
};

customCommands.groups = {
    about: "groups<br>&nbsp;&nbsp;Print the groups a user belongs to.",
    exe: function () { return "root : root"; }
};

customCommands.sudo = {
    about: "sudo [command]<br>&nbsp;&nbsp;Execute a command as another user (root).",
    exe: function (a) {
        if (!a.length) return "usage: sudo command";
        var cmd = a[0].toLowerCase();
        if (commands[cmd]) return "root@" + (linuxFS.getCwd()) + ": " + commands[cmd].exe(a.slice(1));
        return "sudo: " + cmd + ": command not found";
    }
};

customCommands.su = {
    about: "su [user]<br>&nbsp;&nbsp;Change user ID.",
    exe: function (a) { return "Password: " + (a[0] || "root") + " (simulated)"; }
};

customCommands.exit = {
    about: "exit<br>&nbsp;&nbsp;Exit the shell.",
    exe: function () { return "logout<br>(终端会话保持打开，输入任意命令继续练习)"; }
};

customCommands.clear = {
    about: "clear<br>&nbsp;&nbsp;Clear the terminal screen.",
    exe: function () {
        var el = document.getElementById("terminal");
        if (el) el.innerHTML = "";
        return "\u0000";
    }
};

/* ---------- 环境变量 ---------- */
var linuxEnv = { HOME: "/root", PATH: "/usr/bin:/bin", USER: "root", LANG: "zh_CN.UTF-8" };

customCommands.env = {
    about: "env<br>&nbsp;&nbsp;Print environment variables.",
    exe: function () {
        return Object.keys(linuxEnv).map(function (k) { return k + "=" + linuxEnv[k]; }).join("<br>");
    }
};

customCommands.export = {
    about: "export [VAR=value]<br>&nbsp;&nbsp;Set environment variables.",
    exe: function (a) {
        if (!a.length) return Object.keys(linuxEnv).map(function (k) { return k + "=" + linuxEnv[k]; }).join("<br>");
        var x = a[0], i = x.indexOf("=");
        if (i < 0) return linuxEnv[x] !== undefined ? "declare -x " + x + "=\"" + linuxEnv[x] + "\"" : "";
        linuxEnv[x.slice(0, i)] = x.slice(i + 1);
        return "";
    }
};

customCommands.unset = {
    about: "unset VAR<br>&nbsp;&nbsp;Remove environment variables.",
    exe: function (a) { if (a[0]) delete linuxEnv[a[0]]; return ""; }
};

/* ---------- 网络（模拟） ---------- */
customCommands.ping = {
    about: "ping [-c count] host<br>&nbsp;&nbsp;Send ICMP ECHO_REQUEST packets to hosts.",
    exe: function (a) {
        var count = 4, host = "127.0.0.1";
        for (var i = 0; i < a.length; i++) { if (a[i] === "-c") count = parseInt(a[++i], 10) || 4; else if (a[i].charAt(0) !== "-") host = a[i]; }
        var out = ["PING " + host + " (" + host + ") 56(84) bytes of data."];
        for (var j = 0; j < count; j++) out.push("64 bytes from " + host + ": icmp_seq=" + (j + 1) + " ttl=64 time=" + (5 + ((j * 7) % 13)) + "." + ((j * 3) % 9) + " ms");
        out.push("", "--- " + host + " ping statistics ---", count + " packets transmitted, " + count + " received, 0% packet loss, time " + (count * 11) + "ms");
        return out.join("<br>");
    }
};

customCommands.wget = {
    about: "wget [url]<br>&nbsp;&nbsp;The non-interactive network downloader (simulated).",
    exe: function (a) {
        var url = a.filter(function (x) { return x.indexOf("http") === 0; })[0] || "http://example.com/file.zip";
        var d = new Date();
        return "--" + d.toISOString().slice(0, 19).replace("T", " ") + "--  " + url + "<br>" +
            "Resolving example.com... 93.184.216.34<br>" +
            "Connecting to example.com|93.184.216.34|:443... connected.<br>" +
            "HTTP request sent, awaiting response... 200 OK<br>" +
            "Length: 1048576 (1.0M) [application/zip]<br>" +
            "Saving to: 'file.zip'<br><br>" +
            "file.zip        100%[===============>]   1.00M  12.5MB/s  in 0.08s<br><br>" +
            d.toISOString().slice(0, 19).replace("T", " ") + " (12.5 MB/s) - 'file.zip' saved [1048576/1048576]";
    }
};

customCommands.curl = {
    about: "curl [url]<br>&nbsp;&nbsp;Transfer data from or to a server (simulated).",
    exe: function (a) {
        var url = a.filter(function (x) { return x.indexOf("http") === 0; })[0] || "http://example.com";
        return "  % Total    % Received % Xferd  Average Speed   Time    Time Time  Current<br>" +
            "                                 Dload  Upload Total   Spent    Left  Speed<br>" +
            "<hr><br>" +
            "  0     0    0     0    0     0      0      0 --:--:--  0:00:01 --:--:--     0<br>" +
            "100 10485k  100 10485k    0     0  13106      0  0:00:01  0:00:01 --:--:-- 13106<br>" +
            "HTTP/1.1 200 OK<br>Content-Type: text/html";
    }
};

customCommands.ifconfig = {
    about: "ifconfig<br>&nbsp;&nbsp;Configure a network interface (display).",
    exe: function () {
        return "eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500<br>" +
            "        inet 192.168.8.130  netmask 255.255.255.0  broadcast 192.168.8.255<br>" +
            "        ether ac:33:28:39:6a:24  txqueuelen 1000  (Ethernet)<br><br>" +
            "wlan0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500<br>" +
            "        inet 192.168.8.131  netmask 255.255.255.0  broadcast 192.168.8.255<br>" +
            "        ether 14:d8:81:72:ce:fc  txqueuelen 1000  ( Wireless Ethernet )";
    }
};

customCommands.ip = {
    about: "ip addr<br>&nbsp;&nbsp;Show or manage devices, routing tables, etc.",
    exe: function () {
        return "1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536 qdisc noqueue state UNKNOWN<br>" +
            "    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00<br>" +
            "    inet 127.0.0.1/8 scope host lo<br>" +
            "2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc fq_codel state UP<br>" +
            "    link/ether ac:33:28:39:6a:24 brd ff:ff:ff:ff:ff:ff<br>" +
            "    inet 192.168.8.130/24 brd 192.168.8.255 scope global eth0";
    }
};

customCommands.netstat = {
    about: "netstat<br>&nbsp;&nbsp;Print network connections and routing tables (simulated).",
    exe: function () {
        return "Active Internet connections (w/o servers)<br>" +
            "Proto Recv-Q Send-Q Local Address           Foreign Address         State       <br>" +
            "tcp        0      0 192.168.8.130:22      10.0.0.5:52344      ESTABLISHED <br>" +
            "tcp        0      0 192.168.8.130:443     203.0.113.9:61234     TIME_WAIT   <br>" +
            "udp        0      0 192.168.8.130:68      0.0.0.0:*                           ";
    }
};

/* ---------- 压缩打包（模拟） ---------- */
customCommands.tar = {
    about: "tar [-c|x|z]vf archive.tar [files...]<br>&nbsp;&nbsp;The archiving utility (simulated).",
    exe: function (a) {
        var mode = "", verbose = false, archive = null, files = [];
        a.forEach(function (x) {
            if (x.indexOf("-") === 0) {
                x.slice(1).split("").forEach(function (c) {
                    if ("cxzv".indexOf(c) >= 0) mode += c;
                    if (c === "v") verbose = true;
                    if (c === "f") archive = a[a.indexOf(x) + 1];
                });
            } else if (x.charAt(0) !== "-") files.push(x);
        });
        if (!archive) return "tar: Missing archive name";
        if (mode.indexOf("c") >= 0) {
            var out = "tar: " + archive + " created";
            if (verbose) files.forEach(function (f) { out += "<br>" + f + " added to archive"; });
            return out;
        }
        if (mode.indexOf("x") >= 0) {
            var out2 = "tar: " + archive + " extracted";
            if (verbose) files.forEach(function (f) { out2 += "<br>x " + f; });
            return out2;
        }
        return "tar: options must be specified";
    }
};

customCommands.zip = {
    about: "zip archive.zip [files...]<br>&nbsp;&nbsp;Package and compress files (simulated).",
    exe: function (a) {
        if (a.length < 2) return "zip: archive name missing";
        return "  adding: " + a.slice(1).join(", ") + " (deflated 62%)";
    }
};

customCommands.unzip = {
    about: "unzip archive.zip<br>&nbsp;&nbsp;Extract files from archive (simulated).",
    exe: function (a) {
        if (!a.length) return "unzip: cannot find or open archive.zip";
        return "Archive:  " + a[0] + "<br>" + "  inflating: file1.txt<br>  inflating: file2.txt";
    }
};

customCommands.gzip = {
    about: "gzip [file]<br>&nbsp;&nbsp;Compress files (simulated).",
    exe: function (a) {
        if (!a.length) return "gzip: missing operand";
        return a[0] + " compressed to " + a[0] + ".gz (simulated)";
    }
};

/* ---------- 帮助 ---------- */
customCommands.man = {
    about: "man [command]<br>&nbsp;&nbsp;Display the manual page for a command.",
    exe: function (a) {
        if (!a.length) return "What manual page do you want?";
        var c = a[0].toLowerCase();
        if (commands[c]) return commands[c].about.replace(/<br>/g, "\n").replace(/&nbsp;&nbsp;/g, "    ");
        return "No manual entry for " + c;
    }
};

customCommands.type = {
    about: "type [command]<br>&nbsp;&nbsp;Show how a command would be interpreted.",
    exe: function (a) {
        var c = a[0];
        if (commands[c.toLowerCase()]) return "type: " + c + ": shell built-in (simulated)";
        return "type: " + c + ": not found";
    }
};

customCommands.whereis = {
    about: "whereis [command]<br>&nbsp;&nbsp;Locate the binary, source, and manual pages.",
    exe: function (a) {
        var c = a[0];
        if (commands[c.toLowerCase()]) return c + ": /usr/bin/" + c + " /usr/share/man/man1/" + c + ".1.gz";
        return c + ":";
    }
};

/* ---------- 小工具 ---------- */
customCommands.bc = {
    about: "bc [expression]<br>&nbsp;&nbsp;An arbitrary precision calculator language.",
    exe: function (a) {
        var expr = a.join(" ").replace(/;/g, "");
        if (!expr) return "";
        if (!/^[\d\s+\-*/().%^]+$/.test(expr)) return "bc: syntax error: illegal character";
        try {
            var e = expr.replace(/\^/g, "**");
            var v = Function('"use strict";return (' + e + ")")();
            return String(Math.round(v * 1000000) / 1000000);
        } catch (err) { return "bc: syntax error"; }
    }
};

customCommands.xargs = {
    about: "xargs [command]<br>&nbsp;&nbsp;Build and execute command lines from standard input (simulated).",
    exe: function (a) { return "(simulated) " + a.join(" "); }
};

customCommands.tee = {
    about: "tee [-a] [file]<br>&nbsp;&nbsp;Read from stdin and write to files and stdout (simulated).",
    exe: function (a) {
        var append = false, file = null, text = [];
        a.forEach(function (x) { if (x === "-a") append = true; else if (x.charAt(0) !== "-") { if (file === null) file = x; else text.push(x); } });
        if (file) {
            linuxFS.writeFile(linuxFS.resolve(file), text.join(" "), append);
            return text.join(" ");
        }
        return text.join(" ");
    }
};

/* ---------- 输出染色：错误红、普通绿 ---------- */
(function () {
    var errRe = /(error|failed|cannot|No such file|not found|invalid|usage:|denied|Permission|Is a directory|No such process|No manual entry|missing operand|too many|syntax error)/i;
    Object.keys(customCommands).forEach(function (k) {
        var orig = customCommands[k].exe;
        customCommands[k].exe = function (args) {
            // 终端会把命令名作为 args[0] 传入，剥掉它
            if (args.length && args[0] === k) args = args.slice(1);
            var r = orig.apply(this, arguments);
            if (typeof r === "string" && r.length) {
                var colored = r.split("<br>").map(function (line) {
                    if (errRe.test(line)) return '<span class="t-err">' + line + "</span>";
                    return line;
                });
                return colored.join("<br>");
            }
            return r;
        };
    });
})();

var commands = extendObject(builtInCommands, customCommands);
