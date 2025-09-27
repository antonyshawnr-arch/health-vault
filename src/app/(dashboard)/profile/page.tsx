
'use client';

import { useState } from 'react';
import { User, Edit, Save, PlusCircle, Trash2 } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { sampleUser } from '@/lib/data';
import { placeholderImages } from '@/lib/placeholder-images';
import { useTranslation } from '@/hooks/use-translation';
import { useToast } from '@/hooks/use-toast';

export default function ProfilePage() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState(sampleUser);
  const userAvatar = placeholderImages.find(p => p.id === 'user-avatar');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, section?: 'emergencyContacts', index?: number, field?: string) => {
    const { name, value } = e.target;
    if (section === 'emergencyContacts' && index !== undefined && field) {
      const updatedContacts = [...user.emergencyContacts];
      updatedContacts[index] = { ...updatedContacts[index], [field]: value };
      setUser({ ...user, emergencyContacts: updatedContacts });
    } else {
      setUser({ ...user, [name]: value });
    }
  };
  
  const handleArrayChange = (name: 'allergies' | 'conditions' | 'medications', value: string) => {
    setUser({ ...user, [name]: value.split(',').map(item => item.trim()) });
  };
  
  const handleSave = () => {
    setIsEditing(false);
    toast({
      title: t('profileUpdated'),
      description: t('profileUpdatedDescription'),
    });
    // Here you would typically save the data to your backend.
    console.log("Updated user data:", user);
  }

  return (
    <div className="grid gap-8">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 border">
              <AvatarImage src={userAvatar?.imageUrl} alt={user.name} data-ai-hint={userAvatar?.imageHint} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">{user.name}</CardTitle>
              <CardDescription>{t('manageProfile')}</CardDescription>
            </div>
          </div>
          {isEditing ? (
            <Button onClick={handleSave}>
              <Save className="mr-2" /> {t('saveChanges')}
            </Button>
          ) : (
            <Button variant="outline" onClick={() => setIsEditing(true)}>
              <Edit className="mr-2" /> {t('editProfile')}
            </Button>
          )}
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
            {/* Personal Information */}
            <Card>
                <CardHeader>
                    <CardTitle>{t('personalInformation')}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="name">{t('name')}</Label>
                        {isEditing ? <Input id="name" name="name" value={user.name} onChange={handleInputChange} /> : <p className="text-muted-foreground">{user.name}</p>}
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="dob">{t('dob')}</Label>
                        {isEditing ? <Input id="dob" name="dob" value={user.dob} onChange={handleInputChange} /> : <p className="text-muted-foreground">{user.dob}</p>}
                    </div>
                </CardContent>
            </Card>

             {/* Medical Information */}
            <Card>
                <CardHeader>
                    <CardTitle>{t('medicalInformation')}</CardTitle>
                </CardHeader>
                <CardContent className="grid gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="bloodType">{t('bloodType')}</Label>
                        {isEditing ? <Input id="bloodType" name="bloodType" value={user.bloodType} onChange={handleInputChange} /> : <p className="font-bold text-lg">{user.bloodType}</p>}
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="allergies">{t('allergies')}</Label>
                        {isEditing ? 
                            <Input id="allergies" value={user.allergies.join(', ')} onChange={(e) => handleArrayChange('allergies', e.target.value)} />
                         : 
                            <div className="flex flex-wrap gap-2">{user.allergies.map(a => <Badge variant="secondary" key={a}>{a}</Badge>)}</div>
                        }
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="conditions">{t('conditions')}</Label>
                         {isEditing ? 
                            <Input id="conditions" value={user.conditions.join(', ')} onChange={(e) => handleArrayChange('conditions', e.target.value)} />
                         : 
                            <div className="flex flex-wrap gap-2">{user.conditions.map(c => <Badge variant="outline" key={c}>{c}</Badge>)}</div>
                        }
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="medications">{t('medications')}</Label>
                         {isEditing ? 
                            <Input id="medications" value={user.medications.join(', ')} onChange={(e) => handleArrayChange('medications', e.target.value)} />
                         : 
                            <p className="text-muted-foreground">{user.medications.join(', ')}</p>
                        }
                    </div>
                </CardContent>
            </Card>

            {/* Emergency Contacts */}
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>{t('emergencyContacts')}</CardTitle>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        {user.emergencyContacts.map((contact, index) => (
                             <Card key={index} className="p-4 grid md:grid-cols-3 gap-4 items-center">
                                <div className="grid gap-2">
                                    <Label htmlFor={`contact-name-${index}`}>{t('name')}</Label>
                                    {isEditing ? <Input id={`contact-name-${index}`} value={contact.name} onChange={(e) => handleInputChange(e, 'emergencyContacts', index, 'name')} /> : <p className="text-muted-foreground">{contact.name}</p>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor={`contact-relationship-${index}`}>{t('relationship')}</Label>
                                    {isEditing ? <Input id={`contact-relationship-${index}`} value={contact.relationship} onChange={(e) => handleInputChange(e, 'emergencyContacts', index, 'relationship')} /> : <p className="text-muted-foreground">{contact.relationship}</p>}
                                </div>
                                <div className="grid gap-2">
                                    <Label htmlFor={`contact-phone-${index}`}>{t('phone')}</Label>
                                    <div className='flex gap-2 items-center'>
                                      {isEditing ? <Input id={`contact-phone-${index}`} value={contact.phone} onChange={(e) => handleInputChange(e, 'emergencyContacts', index, 'phone')} /> : <p className="text-muted-foreground">{contact.phone}</p>}
                                      {isEditing && <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4" /></Button>}
                                    </div>
                                </div>
                            </Card>
                        ))}
                        {isEditing && (
                             <Button variant="outline" className="w-full">
                                <PlusCircle className="mr-2" /> {t('addEmergencyContact')}
                             </Button>
                        )}
                    </CardContent>
                </Card>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
