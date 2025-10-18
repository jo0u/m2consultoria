"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Building2, Users, TrendingUp, FileText, Calculator, BarChart3, MessageCircle, Shield, DollarSign, Lightbulb, CheckCircle, Star } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NavigationMenu from "@/components/NavigationMenu";

const Index = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    description: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Orçamento enviado! Entraremos em contato em breve.");
    setFormData({ name: "", email: "", phone: "", description: "" });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const areasAtuacao = [
    {
      icon: <FileText className="h-8 w-8 text-blue-800" />,
      title: "Contabilidade Geral",
      description: "Balanços, DRE, conciliações e relatórios gerenciais."
    },
    {
      icon: <Calculator className="h-8 w-8 text-blue-800" />,
      title: "Fiscal e Tributário",
      description: "Apuração de impostos, declarações fiscais, planejamento e recuperação de créditos."
    },
    {
      icon: <TrendingUp className="h-8 w-8 text-blue-800" />,
      title: "Financeiro",
      description: "Contas a pagar e receber, fluxo de caixa e conciliação bancária."
    },
    {
      icon: <Users className="h-8 w-8 text-blue-800" />,
      title: "Departamento Pessoal",
      description: "Folha de pagamento, admissões, demissões e férias."
    },
    {
      icon: <Building2 className="h-8 w-8 text-blue-800" />,
      title: "Consultoria Empresarial",
      description: "Abertura, regularização e planejamento estratégico de empresas."
    },
    {
      icon: <BarChart3 className="h-8 w-8 text-blue-800" />,
      title: "Gestão e Planejamento",
      description: "Gestão de custos, planejamento fiscal e viabilidade econômica."
    }
  ];

  const depoimentos = [
    {
      nome: "Carlos Silva",
      empresa: "Tech Solutions Ltda",
      texto: "Excelente atendimento e agilidade nas entregas. A M2 transformou nossa contabilidade!",
      avatar: "👨‍💼"
    },
    {
      nome: "Ana Paula",
      empresa: "Moda Express",
      texto: "Profissionais competentes e dedicados. Recomendo a todos que buscam qualidade e segurança.",
      avatar: "👩‍💼"
    },
    {
      nome: "Roberto Mendes",
      empresa: "Construtora Alpha",
      texto: "Soluções completas e personalizadas. A M2 é parceira estratégica do nosso negócio.",
      avatar: "👨‍🔧"
    }
  ];

  const numeros = [
    { valor: 120, texto: "clientes atendidos", icone: <Users className="h-8 w-8" /> },
    { valor: 300, texto: "declarações fiscais entregues", icone: <FileText className="h-8 w-8" /> },
    { valor: 10, texto: "anos de experiência", icone: <Star className="h-8 w-8" /> },
    { valor: 98, texto: "de satisfação", icone: <CheckCircle className="h-8 w-8" />, suffix: "%" }
  ];

  const [countedNumbers, setCountedNumbers] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const duration = 2000; // 2 segundos para a contagem
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const newNumbers = numeros.map((numero, index) => {
        const currentValue = Math.floor(numero.valor * progress);
        return currentValue;
      });
      
      setCountedNumbers(newNumbers);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="min-h-screen">
      <NavigationMenu />

      {/* Hero Section */}
      <motion.section 
        className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 py-32 overflow-hidden"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-8"
            >
              <motion.h1 
                className="text-5xl md:text-6xl font-bold text-white mb-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Contabilidade e Consultoria Empresarial em um só lugar
              </motion.h1>
              <motion.p 
                className="text-xl md:text-2xl text-blue-100 font-medium mb-8 max-w-3xl mx-auto leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                Soluções completas em contabilidade, fiscal, tributário e planejamento estratégico para o crescimento do seu negócio.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4 justify-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Button 
                  size="lg" 
                  className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-3 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
                >
                  Fale com um especialista
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-full text-lg font-semibold transition-all duration-300"
                  onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Conheça nossos serviços
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Serviços Rápidos */}
      <motion.section 
        id="servicos"
        className="py-20 bg-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl font-bold text-blue-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Serviços Rápidos
            </motion.h2>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            <motion.div variants={itemVariants}>
              <Card className="h-[400px] flex flex-col bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl">
                <CardHeader className="text-center">
                  <FileText className="h-12 w-12 text-blue-800 mx-auto mb-4" />
                  <CardTitle className="text-2xl text-blue-900">Contabilidade Geral</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex items-center justify-center">
                  <CardDescription className="text-center text-gray-600 text-lg">
                    Balanços, DRE, conciliações e relatórios gerenciais completos.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Card className="h-[400px] flex flex-col bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl">
                <CardHeader className="text-center">
                  <Calculator className="h-12 w-12 text-blue-800 mx-auto mb-4" />
                  <CardTitle className="text-2xl text-blue-900">Fiscal e Tributário</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex items-center justify-center">
                  <CardDescription className="text-center text-gray-600 text-lg">
                    Apuração de impostos, declarações fiscais e planejamento tributário.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <Card className="h-[400px] flex flex-col bg-gradient-to-br from-blue-50 to-white border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 hover:shadow-xl">
                <CardHeader className="text-center">
                  <Building2 className="h-12 w-12 text-blue-800 mx-auto mb-4" />
                  <CardTitle className="text-2xl text-blue-900">Consultoria Empresarial</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow flex items-center justify-center">
                  <CardDescription className="text-center text-gray-600 text-lg">
                    Abertura, regularização e planejamento estratégico de empresas.
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
          
          {/* Botão de contato após os serviços */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
            >
              Fale com um especialista
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Sobre a Empresa */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-2 lg:order-1"
            >
              <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
                <h2 className="text-3xl font-bold text-blue-900 mb-6">Anos de Experiência e Confiança em Contabilidade</h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  Com anos de experiência no setor contábil, a M2 é referência em assessoria contábil e empresarial, atuando com ética, agilidade e precisão.
                </p>
                <p className="text-gray-700 text-lg leading-relaxed mb-8">
                  Oferecemos soluções completas para empresas e pessoas físicas, garantindo segurança e eficiência em cada processo.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-full"
                    onClick={() => document.getElementById("atuacao")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Conheça nossos serviços
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-blue-800 text-blue-800 hover:bg-blue-50 px-8 py-3 rounded-full"
                    onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
                  >
                    Fale conosco
                  </Button>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="order-1 lg:order-2"
            >
              <div className="relative">
                <div className="aspect-video bg-gradient-to-br from-blue-200 to-blue-300 rounded-2xl shadow-xl flex items-center justify-center">
                  <div className="text-center text-blue-800">
                    <Building2 className="h-24 w-24 mx-auto mb-4" />
                    <p className="text-xl font-semibold">Escritório Moderno</p>
                    <p className="text-blue-700">Equipe Profissional</p>
                  </div>
                </div>
                <div className="absolute -top-4 -right-4 bg-yellow-500 text-blue-900 px-4 py-2 rounded-full font-semibold shadow-lg">
                  10+ Anos
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Áreas de Atuação */}
      <motion.section 
        id="atuacao"
        className="py-20 bg-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl font-bold text-blue-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Áreas de Atuação
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Soluções completas para todas as necessidades do seu negócio
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {areasAtuacao.map((area, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-[380px] flex flex-col bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200">
                  <CardHeader className="text-center flex-shrink-0">
                    <motion.div 
                      className="flex justify-center mb-4"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      {area.icon}
                    </motion.div>
                    <CardTitle className="text-xl text-blue-900 leading-tight">{area.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow flex items-center justify-center">
                    <CardDescription className="text-center text-gray-600 leading-relaxed">
                      {area.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Botão de contato após as áreas de atuação */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
            >
              Fale com um especialista
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Nossos Números */}
      <motion.section 
        className="py-20 bg-blue-900 text-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Nossos Números
            </motion.h2>
            <motion.p 
              className="text-xl text-blue-200"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Resultados que falam por nós
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {numeros.map((numero, index) => (
              <motion.div key={index} variants={itemVariants} className="text-center">
                <div className="bg-white bg-opacity-10 rounded-2xl h-[280px] flex flex-col justify-center items-center p-8 backdrop-blur-sm">
                  <div className="flex justify-center mb-4">
                    {numero.icone}
                  </div>
                  <div className="text-4xl font-bold mb-2">
                    {countedNumbers[index] > 100 ? 
                      `+${countedNumbers[index]}` : 
                      countedNumbers[index] > 10 ? 
                      `+${countedNumbers[index]}` : 
                      `+${countedNumbers[index]}`
                    }
                    {numero.suffix}
                  </div>
                  <div className="text-lg text-blue-200">{numero.texto}</div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Botão de contato após os números */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-yellow-500 hover:bg-yellow-600 text-blue-900 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
            >
              Fale com um especialista
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Depoimentos */}
      <motion.section 
        className="py-20 bg-gray-50"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl font-bold text-blue-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Depoimentos de Clientes
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              O que nossos clientes dizem sobre nosso trabalho
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {depoimentos.map((depoimento, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-[350px] flex flex-col bg-white border border-gray-200">
                  <CardContent className="flex-grow flex flex-col items-center text-center p-8">
                    <div className="text-4xl mb-4">{depoimento.avatar}</div>
                    <p className="text-gray-700 text-lg leading-relaxed mb-6 italic">
                      "{depoimento.texto}"
                    </p>
                    <div className="w-full">
                      <h4 className="font-semibold text-blue-900">{depoimento.nome}</h4>
                      <p className="text-gray-600">{depoimento.empresa}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Botão de contato após os depoimentos */}
          <motion.div 
            className="text-center mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Button 
              size="lg" 
              className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
            >
              Fale conosco
            </Button>
          </motion.div>
        </div>
      </motion.section>

      {/* Solicite um Orçamento */}
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl font-bold text-blue-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
              Solicite um Orçamento
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Preencha o formulário e receba seu orçamento personalizado
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="max-w-2xl mx-auto"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="border-2 border-blue-200">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl text-blue-900">Orçamento Personalizado</CardTitle>
                <CardDescription className="text-gray-600">
                  Envie seus dados e entraremos em contato com uma proposta personalizada
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <input
                        type="text"
                        name="name"
                        placeholder="Seu nome"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <input
                        type="email"
                        name="email"
                        placeholder="Seu e-mail"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </motion.div>
                  </div>
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Seu celular"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                      required
                    />
                  </motion.div>
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <textarea
                      name="description"
                      placeholder="Descreva sua necessidade"
                      value={formData.description}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-300"
                      required
                    />
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-blue-800 hover:bg-blue-900 text-white py-3 rounded-lg font-semibold"
                    >
                      Enviar Orçamento
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.section>

      {/* Contato e Endereço */}
      <motion.section 
        id="contato"
        className="py-20 bg-gray-50"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-4xl font-bold text-blue-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Contato e Endereço
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Estamos à disposição para ajudar seu negócio
            </motion.p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Formulário de Contato */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <Card className="h-full border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-900">Envie uma Mensagem</CardTitle>
                  <CardDescription className="text-gray-600">
                    Entre em contato diretamente conosco
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <input
                        type="text"
                        name="name"
                        placeholder="Seu nome"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <input
                        type="email"
                        name="email"
                        placeholder="Seu e-mail"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <input
                        type="tel"
                        name="phone"
                        placeholder="Seu telefone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                        required
                      />
                    </motion.div>
                    <motion.div whileFocus={{ scale: 1.02 }}>
                      <textarea
                        name="message"
                        placeholder="Sua mensagem"
                        value={formData.message}
                        onChange={handleInputChange}
                        rows={4}
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all duration-300"
                        required
                      />
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.05 }}>
                      <Button 
                        type="submit" 
                        size="lg" 
                        className="w-full bg-blue-800 hover:bg-blue-900 text-white"
                      >
                        Enviar Mensagem
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Informações de Contato */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Card className="h-full border-2 border-blue-200">
                <CardHeader>
                  <CardTitle className="text-2xl text-blue-900">Informações de Contato</CardTitle>
                  <CardDescription className="text-gray-600">
                    Todas as formas de entrar em contato conosco
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <motion.div 
                    className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Mail className="h-6 w-6 text-blue-800" />
                    <div>
                      <p className="font-semibold text-blue-900">E-mail</p>
                      <p className="text-gray-600">contato.m2contabil@gmail.com</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Phone className="h-6 w-6 text-blue-800" />
                    <div>
                      <p className="font-semibold text-blue-900">WhatsApp</p>
                      <p className="text-gray-600">(11) 97092-4364</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Building2 className="h-6 w-6 text-blue-800" />
                    <div>
                      <p className="font-semibold text-blue-900">Instagram</p>
                      <p className="text-gray-600">@m2.assessoriacontabil</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="flex items-center space-x-4 p-4 bg-blue-50 rounded-lg"
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MessageCircle className="h-6 w-6 text-blue-800" />
                    <div>
                      <p className="font-semibold text-blue-900">Atendimento</p>
                      <p className="text-gray-600">100% Online</p>
                    </div>
                  </motion.div>
                  
                  <motion.div 
                    className="mt-8"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Button 
                      size="lg" 
                      className="w-full bg-green-600 hover:bg-green-700 text-white"
                      onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
                    >
                      Fale conosco no WhatsApp
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* WhatsApp Flutuante */}
      <motion.div 
        className="fixed bottom-6 right-6 z-50"
        whileHover={{ scale: 1.1, rotate: 10 }}
        transition={{ duration: 0.3 }}
      >
        <Button 
          size="lg" 
          className="bg-green-600 hover:bg-green-700 text-white rounded-full p-4 shadow-lg"
          onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
        >
          <MessageCircle className="h-6 w-6" />
        </Button>
      </motion.div>

      {/* Rodapé */}
      <motion.footer 
        className="bg-blue-900 text-white py-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              className="text-center md:text-left"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-4">M2</h3>
              <p className="text-blue-200 mb-4">Assessoria Contábil e Empresarial</p>
              <p className="text-blue-300 text-sm">Soluções completas para o seu negócio</p>
            </motion.div>
            
            <motion.div 
              className="text-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h4 className="text-lg font-semibold mb-4">Páginas</h4>
              <div className="flex flex-wrap justify-center gap-4">
                <a href="#" className="hover:text-blue-200 transition-colors duration-300">Home</a>
                <a href="#servicos" className="hover:text-blue-200 transition-colors duration-300">Serviços</a>
                <a href="#atuacao" className="hover:text-blue-200 transition-colors duration-300">Áreas de Atuação</a>
                <a href="#contato" className="hover:text-blue-200 transition-colors duration-300">Contato</a>
              </div>
            </motion.div>
            
            <motion.div 
              className="text-center md:text-right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h4 className="text-lg font-semibold mb-4">Redes Sociais</h4>
              <div className="flex justify-center md:justify-end gap-4 mb-4">
                <a href="#" className="hover:text-blue-200 transition-colors duration-300">
                  <Building2 className="h-6 w-6" />
                </a>
              </div>
              <p className="text-blue-300 text-sm">Desenvolvido por JJSites</p>
            </motion.div>
          </div>
        </div>
      </motion.footer>

      <MadeWithDyad />
    </div>
  );
};

export default Index;