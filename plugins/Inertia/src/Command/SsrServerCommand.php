<?php
declare(strict_types=1);

namespace Inertia\Command;

use Cake\Command\Command;
use Cake\Console\Arguments;
use Cake\Console\ConsoleIo;
use Cake\Core\Configure;

/**
 * SSR Server command.
 */
class SsrServerCommand extends Command
{
    /**
     * Hook method for defining this command's option parser.
     *
     * @param \Cake\Console\ConsoleOptionParser $parser The parser to be defined
     * @return \Cake\Console\ConsoleOptionParser The built parser.
     */
    public function buildOptionParser($parser): \Cake\Console\ConsoleOptionParser
    {
        $parser = parent::buildOptionParser($parser);
        $parser->setDescription('Start the Inertia.js SSR server');
        
        $parser->addOption('port', [
            'short' => 'p',
            'help' => 'Port to run the SSR server on',
            'default' => '13715',
        ]);
        
        $parser->addOption('build', [
            'short' => 'b',
            'help' => 'Build SSR bundle before starting server',
            'boolean' => true,
            'default' => false,
        ]);

        return $parser;
    }

    /**
     * Implement this method with your command's logic.
     *
     * @param \Cake\Console\Arguments $args The command arguments.
     * @param \Cake\Console\ConsoleIo $io The console io
     * @return null|void|int The exit code or null for success
     */
    public function execute(Arguments $args, ConsoleIo $io)
    {
        $port = $args->getOption('port');
        $build = $args->getOption('build');
        
        $io->out('<info>🚀 Inertia.js SSR Server</info>');
        $io->out('');
        
        // Check if SSR is enabled
        $ssrConfig = Configure::read('SSR', []);
        $ssrEnabled = $ssrConfig['enabled'] ?? false;
        
        if (!$ssrEnabled) {
            $io->warning('⚠️  SSR is disabled in configuration');
            $io->out('To enable SSR, set "enabled" => true in config/app_local.php');
            $io->out('');
        }
        
        $rootDir = ROOT;
        
        // Build SSR bundle if requested
        if ($build) {
            $io->out('<info>📦 Building SSR bundle...</info>');
            $io->out('');
            
            $buildCommand = "cd $rootDir && npm run build:ssr";
            $io->verbose("Running: $buildCommand");
            
            passthru($buildCommand, $buildResult);
            
            if ($buildResult !== 0) {
                $io->error('❌ Build failed!');
                return static::CODE_ERROR;
            }
            
            $io->success('✅ Build completed');
            $io->out('');
        }
        
        // Check if bundle exists
        $ssrBundle = $rootDir . DS . 'webroot' . DS . 'assets' . DS . 'ssr' . DS . 'ssr.js';
        if (!file_exists($ssrBundle)) {
            $io->error('❌ SSR bundle not found!');
            $io->out('Expected: ' . $ssrBundle);
            $io->out('');
            $io->out('Run: <info>bin/cake ssr_server --build</info>');
            $io->out('Or:  <info>npm run build:ssr</info>');
            return static::CODE_ERROR;
        }
        
        $io->out('<info>📋 Configuration:</info>');
        $io->out('   Port: ' . $port);
        $io->out('   Bundle: ' . $ssrBundle);
        $io->out('');
        
        $io->out('<info>Starting SSR server...</info>');
        $io->out('<comment>Press Ctrl+C to stop</comment>');
        $io->out('');
        
        // Start SSR server
        $serverCommand = "cd $rootDir && SSR_PORT=$port node ssr-server.js";
        passthru($serverCommand, $result);
        
        return $result === 0 ? static::CODE_SUCCESS : static::CODE_ERROR;
    }
}

