import * as fs from 'fs';
import * as path from 'path';

type LogLevel = 'INFO' | 'WARN' | 'ERROR' | 'DEBUG';

/**
 * Logger — lightweight structured logger that writes to console and a log file.
 * Used by page actions to emit step-level logs.
 */
export class Logger {
  private static logDir = 'logs';
  private static logFile = path.join(Logger.logDir, 'playwright.log');

  static init(): void {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  static info(message: string):  void { this.log('INFO',  message); }
  static warn(message: string):  void { this.log('WARN',  message); }
  static error(message: string): void { this.log('ERROR', message); }
  static debug(message: string): void { this.log('DEBUG', message); }

  private static log(level: LogLevel, message: string): void {
    const ts = new Date().toISOString().replace('T', ' ').slice(0, 23);
    const line = `${ts} [${level.padEnd(5)}] ${message}`;
    console.log(line);
    try {
      this.init();
      fs.appendFileSync(this.logFile, line + '\n');
    } catch { /* ignore file write errors */ }
  }
}
