"use client";

import { MadeWithDyad } from "@/components/made-with-dyad";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Mail, Phone, Building2, Users, TrendingUp, FileText, Calculator, BarChart3, MessageCircle, Shield, DollarSign, Lightbulb } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

const Index = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mensagem enviada! Entraremos em contato em breve.");
    setFormData({ name: "", email: "", phone: "", message: "" });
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
    },
    {
      icon: <Users className="h-8 w-8 text-blue-800" />,
      title: "Pessoa Física",
      description: "Imposto de Renda, regularização de CPF e consultoria financeira pessoal."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-800" />,
      title: "Compliance e Legal",
      description: "Regularização societária, consultoria legal e conformidade tributária."
    },
    {
      icon: <DollarSign className="h-8 w-8 text-blue-800" />,
      title: "Controladoria",
      description: "Análise de custos, indicadores de performance e gestão financeira estratégica."
    }
  ];

  const diferenciais = [
    { icon: "🎯", text: "Atendimento personalizado" },
    { icon: "🔍", text: "Transparência e confiança" },
    { icon: "📋", text: "Soluções completas para empresas e pessoas físicas" },
    { icon: "🚀", text: "Planejamento estratégico e contabilidade consultiva" }
  ];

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
      {/* Hero Section */}
      <motion.section 
        className="bg-gradient-to-br from-blue-50 to-white py-20"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <motion.h1 
              className="text-6xl font-bold text-blue-900 mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              M2
            </motion.h1>
            <motion.p 
              className="text-2xl text-blue-800 font-semibold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Seu parceiro confiável em contabilidade e gestão empresarial.
            </motion.p>
            <motion.p 
              className="text-lg text-gray-600 max-w-3xl mx-auto mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              A M2 Assessoria Contábil e Empresarial oferece soluções completas em contabilidade, fiscal, tributário e consultoria para o crescimento do seu negócio.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <Button 
                size="lg" 
                className="bg-blue-800 hover:bg-blue-900 text-white px-8 py-3 rounded-full text-lg"
                onClick={() => window.open("https://wa.me/5511970924364", "_blank")}
              >
                Fale conosco no WhatsApp
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-blue-800 text-blue-800 hover:bg-blue-50 px-8 py-3 rounded-full text-lg"
                onClick={() => document.getElementById("servicos")?.scrollIntoView({ behavior: "smooth" })}
              >
                Conheça nossos serviços
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Sobre a M2 */}
      <motion.section 
        className="py-20 bg-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2 
              className="text-4xl font-bold text-blue-900 mb-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              Quem Somos
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-700 mb-8 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A M2 Assessoria Contábil e Empresarial nasceu com o propósito de oferecer um atendimento transparente, moderno e eficiente. Atuamos com foco na contabilidade consultiva, ajudando nossos clientes a tomarem decisões estratégicas e manterem suas empresas sempre em dia com as obrigações fiscais.
            </motion.p>
            <motion.div 
              className="flex flex-wrap justify-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-800">
                Confiança
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-800">
                Transparência
              </Badge>
              <Badge variant="secondary" className="text-lg px-4 py-2 bg-blue-100 text-blue-800">
                Comprometimento
              </Badge>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Áreas de Atuação */}
      <motion.section 
        id="servicos"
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
                <Card className="h-full flex flex-col bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200">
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
        </div>
      </motion.section>

      {/* Diferenciais */}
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
              Nossos Diferenciais
            </motion.h2>
            <motion.p 
              className="text-lg text-gray-600"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              O que nos torna seu melhor parceiro
            </motion.p>
          </motion.div>
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
          >
            {diferenciais.map((diferencial, index) => (
              <motion.div key={index} variants={itemVariants}>
                <Card className="h-full flex flex-col items-center justify-center bg-blue-50 border-blue-200 hover:bg-blue-100 transition-colors duration-300">
                  <CardContent className="pt-6 flex flex-col items-center justify-center flex-grow">
                    <motion.div 
                      className="text-4xl mb-4"
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      {diferencial.icon}
                    </motion.div>
                    <p className="text-lg font-medium text-blue-900 text-center leading-tight">{diferencial.text}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      {/* Contato */}
      <motion.section 
        className="py-20 bg-blue-900 text-white"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div 
              className="text-center mb-12"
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
                Entre em Contato
              </motion.h2>
              <motion.p 
                className="text-xl text-blue-100"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Estamos prontos para ajudar seu negócio crescer
              </motion.p>
            </motion.div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Informações de Contato */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-semibold mb-6">Informações de Contato</h3>
                <div className="space-y-4">
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Mail className="h-6 w-6 text-blue-300" />
                    <span>contato.m2contabil@gmail.com</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Phone className="h-6 w-6 text-blue-300" />
                    <span>(11) 97092-4364</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <MessageCircle className="h-6 w-6 text-blue-300" />
                    <span>Atendimento Online</span>
                  </motion.div>
                  <motion.div 
                    className="flex items-center space-x-3"
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Building2 className="h-6 w-6 text-blue-300" />
                    <span>@m2.assessoriacontabil</span>
                  </motion.div>
                </div>
                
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
              </motion.div>

              {/* Formulário de Contato */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <h3 className="text-2xl font-semibold mb-6">Envie uma Mensagem</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <motion.div whileFocus={{ scale: 1.02 }}>
                    <input
                      type="text"
                      name="name"
                      placeholder="Seu nome"
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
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
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
                      required
                    />
                  </motion.div>
                  <motion.div whileFocus={{ scale: 1.002 }}>
                    <input
                      type="tel"
                      name="phone"
                      placeholder="Seu telefone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-300"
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
                      className="w-full px-4 py-3 rounded-lg bg-blue-800 border border-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none transition-all duration-300"
                      required
                    />
                  </motion.div>
                  <motion.div whileHover={{ scale: 1.05 }}>
                    <Button 
                      type="submit" 
                      size="lg" 
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Enviar Mensagem
                    </Button>
                  </motion.div>
                </form>
              </motion.div>
            </div>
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
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div 
              className="mb-6 md:mb-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold">M2</h3>
              <p className="text-blue-200 mt-2">Assessoria Contábil e Empresarial</p>
            </motion.div>
            <motion.div 
              className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a href="#" className="hover:text-blue-200 transition-colors duration-300">Home</a>
              <a href="#servicos" className="hover:text-blue-200 transition-colors duration-300">Serviços</a>
              <a href="#" className="hover:text-blue-200 transition-colors duration-300">Contato</a>
              <a href="#" className="hover:text-blue-200 transition-colors duration-300">Política de Privacidade</a>
            </motion.div>
            <motion.div 
              className="text-center md:text-right"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <p className="text-blue-200">© 2024 M2 Assessoria Contábil. Todos os direitos reservados.</p>
            </motion.div>
          </div>
        </div>
      </motion.footer>

      <MadeWithDyad />
    </div>
  );
};

export default Index;