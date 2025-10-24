import { useState } from 'react'
import './App.css'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Brain, Zap, Target, TrendingUp, Rocket, Shield, Sparkles, BarChart3, Code, Database, Globe, Lock } from 'lucide-react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts'

function App() {
  const [selectedModel, setSelectedModel] = useState('grok-ultra')
  const [processingPower, setProcessingPower] = useState(95)

  const performanceData = [
    { name: 'Jan', grok: 85, competitors: 65 },
    { name: 'Feb', grok: 88, competitors: 67 },
    { name: 'Mar', grok: 90, competitors: 68 },
    { name: 'Apr', grok: 92, competitors: 70 },
    { name: 'May', grok: 95, competitors: 71 },
    { name: 'Jun', grok: 98, competitors: 72 },
  ]

  const capabilityData = [
    { capability: 'Reasoning', grok: 98, industry: 75 },
    { capability: 'Speed', grok: 95, industry: 70 },
    { capability: 'Context', grok: 99, industry: 65 },
    { capability: 'Accuracy', grok: 97, industry: 72 },
    { capability: 'Creativity', grok: 96, industry: 68 },
    { capability: 'Scale', grok: 100, industry: 60 },
  ]

  const features = [
    {
      icon: Brain,
      title: 'Advanced Reasoning',
      description: 'Multi-step logical reasoning with unprecedented accuracy',
      metric: '98%',
      color: 'text-purple-500'
    },
    {
      icon: Zap,
      title: 'Lightning Speed',
      description: 'Process millions of tokens per second with minimal latency',
      metric: '10ms',
      color: 'text-yellow-500'
    },
    {
      icon: Target,
      title: 'Precision Accuracy',
      description: 'Industry-leading accuracy across all benchmarks',
      metric: '99.2%',
      color: 'text-blue-500'
    },
    {
      icon: Database,
      title: 'Massive Context',
      description: 'Handle up to 1M tokens in a single context window',
      metric: '1M+',
      color: 'text-green-500'
    },
    {
      icon: Shield,
      title: 'Enterprise Security',
      description: 'Military-grade encryption and compliance standards',
      metric: 'SOC 2',
      color: 'text-red-500'
    },
    {
      icon: Globe,
      title: 'Global Scale',
      description: 'Distributed infrastructure across 50+ regions',
      metric: '50+',
      color: 'text-indigo-500'
    }
  ]

  const benchmarks = [
    { name: 'MMLU', score: 98.5 },
    { name: 'HumanEval', score: 96.2 },
    { name: 'GSM8K', score: 99.1 },
    { name: 'HellaSwag', score: 97.8 },
    { name: 'TruthfulQA', score: 95.6 },
    { name: 'MATH', score: 94.3 },
  ]

  const handleBoost = () => {
    setProcessingPower(Math.min(100, processingPower + 5))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10" />
        <div className="relative container mx-auto px-4 py-16">
          <div className="text-center space-y-6">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30 px-4 py-2 text-sm">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              Next-Generation AI Technology
            </Badge>
            <h1 className="text-6xl font-bold text-white tracking-tight">
              Super Heavy <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">Grok</span> Advantage
            </h1>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Experience the most powerful AI system ever created. Unmatched performance, unprecedented scale, and revolutionary capabilities.
            </p>
            <div className="flex gap-4 justify-center pt-4">
              <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-8">
                <Rocket className="w-5 h-5 mr-2" />
                Get Started
              </Button>
              <Button size="lg" variant="outline" className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10">
                <BarChart3 className="w-5 h-5 mr-2" />
                View Benchmarks
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-purple-400">98.5%</CardTitle>
              <CardDescription className="text-slate-400">Accuracy Rate</CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-blue-400">10ms</CardTitle>
              <CardDescription className="text-slate-400">Response Time</CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-green-400">1M+</CardTitle>
              <CardDescription className="text-slate-400">Token Context</CardDescription>
            </CardHeader>
          </Card>
          <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
            <CardHeader className="pb-3">
              <CardTitle className="text-4xl font-bold text-yellow-400">50+</CardTitle>
              <CardDescription className="text-slate-400">Global Regions</CardDescription>
            </CardHeader>
          </Card>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Unmatched Capabilities</h2>
          <p className="text-slate-400 text-lg">Every feature designed for maximum performance and reliability</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={index} className="bg-slate-900/50 border-purple-500/20 backdrop-blur hover:border-purple-500/40 transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <feature.icon className={`w-12 h-12 ${feature.color}`} />
                  <Badge variant="outline" className="border-purple-500/30 text-purple-300">
                    {feature.metric}
                  </Badge>
                </div>
                <CardTitle className="text-white mt-4">{feature.title}</CardTitle>
                <CardDescription className="text-slate-400">{feature.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      {/* Performance Charts */}
      <div className="container mx-auto px-4 py-12">
        <Tabs defaultValue="performance" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 bg-slate-900/50 border border-purple-500/20">
            <TabsTrigger value="performance" className="data-[state=active]:bg-purple-600">Performance</TabsTrigger>
            <TabsTrigger value="capabilities" className="data-[state=active]:bg-purple-600">Capabilities</TabsTrigger>
            <TabsTrigger value="benchmarks" className="data-[state=active]:bg-purple-600">Benchmarks</TabsTrigger>
          </TabsList>

          <TabsContent value="performance" className="mt-8">
            <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Performance Over Time</CardTitle>
                <CardDescription className="text-slate-400">Grok vs Industry Average</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #6366f1' }}
                      labelStyle={{ color: '#e2e8f0' }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="grok" stroke="#a855f7" strokeWidth={3} name="Grok" />
                    <Line type="monotone" dataKey="competitors" stroke="#64748b" strokeWidth={2} name="Competitors" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="capabilities" className="mt-8">
            <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Capability Comparison</CardTitle>
                <CardDescription className="text-slate-400">Grok vs Industry Standard</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <RadarChart data={capabilityData}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="capability" stroke="#9ca3af" />
                    <PolarRadiusAxis stroke="#9ca3af" />
                    <Radar name="Grok" dataKey="grok" stroke="#a855f7" fill="#a855f7" fillOpacity={0.6} />
                    <Radar name="Industry" dataKey="industry" stroke="#64748b" fill="#64748b" fillOpacity={0.3} />
                    <Legend />
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="benchmarks" className="mt-8">
            <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-white">Industry Benchmarks</CardTitle>
                <CardDescription className="text-slate-400">Leading scores across all major tests</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={benchmarks}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" domain={[0, 100]} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #6366f1' }}
                      labelStyle={{ color: '#e2e8f0' }}
                    />
                    <Bar dataKey="score" fill="#a855f7" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Interactive Demo */}
      <div className="container mx-auto px-4 py-12">
        <Card className="bg-slate-900/50 border-purple-500/20 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-white text-2xl">Live Processing Power</CardTitle>
            <CardDescription className="text-slate-400">Experience real-time AI performance scaling</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Current Processing Power</span>
                <span className="text-purple-400 font-bold">{processingPower}%</span>
              </div>
              <Progress value={processingPower} className="h-3" />
            </div>
            <div className="flex gap-4">
              <Button 
                onClick={handleBoost} 
                className="bg-purple-600 hover:bg-purple-700 flex-1"
                disabled={processingPower >= 100}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Boost Performance
              </Button>
              <Button 
                onClick={() => setProcessingPower(95)} 
                variant="outline"
                className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10"
              >
                Reset
              </Button>
            </div>
            <Separator className="bg-purple-500/20" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-purple-400">{Math.floor(processingPower * 1000)}K</div>
                <div className="text-sm text-slate-400">Tokens/sec</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-400">{Math.floor(100 - processingPower / 2)}ms</div>
                <div className="text-sm text-slate-400">Latency</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-green-400">{processingPower}%</div>
                <div className="text-sm text-slate-400">Accuracy</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-400">{Math.floor(processingPower * 10)}+</div>
                <div className="text-sm text-slate-400">Concurrent</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Model Selection */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white mb-4">Choose Your Model</h2>
          <p className="text-slate-400 text-lg">Optimized configurations for every use case</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card 
            className={`cursor-pointer transition-all ${
              selectedModel === 'grok-lite' 
                ? 'bg-purple-900/30 border-purple-500' 
                : 'bg-slate-900/50 border-purple-500/20'
            } backdrop-blur hover:border-purple-500/40`}
            onClick={() => setSelectedModel('grok-lite')}
          >
            <CardHeader>
              <Code className="w-10 h-10 text-blue-400 mb-2" />
              <CardTitle className="text-white">Grok Lite</CardTitle>
              <CardDescription className="text-slate-400">Fast and efficient for everyday tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• 100K context window</li>
                <li>• 5ms response time</li>
                <li>• 95% accuracy</li>
                <li>• Cost-effective</li>
              </ul>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all ${
              selectedModel === 'grok-ultra' 
                ? 'bg-purple-900/30 border-purple-500' 
                : 'bg-slate-900/50 border-purple-500/20'
            } backdrop-blur hover:border-purple-500/40`}
            onClick={() => setSelectedModel('grok-ultra')}
          >
            <CardHeader>
              <Rocket className="w-10 h-10 text-purple-400 mb-2" />
              <CardTitle className="text-white">Grok Ultra</CardTitle>
              <CardDescription className="text-slate-400">Maximum performance and capabilities</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• 1M context window</li>
                <li>• 10ms response time</li>
                <li>• 98.5% accuracy</li>
                <li>• Enterprise-grade</li>
              </ul>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all ${
              selectedModel === 'grok-quantum' 
                ? 'bg-purple-900/30 border-purple-500' 
                : 'bg-slate-900/50 border-purple-500/20'
            } backdrop-blur hover:border-purple-500/40`}
            onClick={() => setSelectedModel('grok-quantum')}
          >
            <CardHeader>
              <Lock className="w-10 h-10 text-green-400 mb-2" />
              <CardTitle className="text-white">Grok Quantum</CardTitle>
              <CardDescription className="text-slate-400">Next-gen quantum-enhanced AI</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-slate-300">
                <li>• 10M context window</li>
                <li>• 1ms response time</li>
                <li>• 99.9% accuracy</li>
                <li>• Quantum-powered</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-4 py-12">
        <Card className="bg-gradient-to-r from-purple-900/30 to-blue-900/30 border-purple-500/20 backdrop-blur">
          <CardContent className="py-12 text-center space-y-4">
            <h3 className="text-3xl font-bold text-white">Ready to Experience the Advantage?</h3>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Join thousands of organizations leveraging the most powerful AI system ever created
            </p>
            <Button size="lg" className="bg-purple-600 hover:bg-purple-700 text-white px-12 mt-6">
              <Sparkles className="w-5 h-5 mr-2" />
              Start Free Trial
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="border-t border-purple-500/20 py-8">
        <div className="container mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© 2025 Grok AI. All rights reserved. Built with cutting-edge technology.</p>
        </div>
      </div>
    </div>
  )
}

export default App
